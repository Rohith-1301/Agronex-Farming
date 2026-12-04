import React, { useState, useEffect } from 'react';
import { FarmerProvider } from './context/FarmerContext';
import { MarketplaceProvider, useMarketplace } from './context/MarketplaceContext';
import Navbar from './components/Navbar';
import AppSidebarLayout from './components/AppSidebarLayout';
import Footer from './components/Footer';
import AuthModal from './components/AuthModal';
import MarketplaceChatModal from './components/MarketplaceChatModal';

// Core Modules Pages
import HomePage from './pages/HomePage';
import DashboardPage from './pages/DashboardPage';
import CropSelectionPage from './pages/CropSelectionPage';
import CropDoctorPage from './pages/CropDoctorPage';
import AgroAIAssistantPage from './pages/AgroAIAssistantPage';
import GovernmentSchemesPage from './pages/GovernmentSchemesPage';
import ProfitCalculatorPage from './pages/ProfitCalculatorPage';
import SprayDecisionPage from './pages/SprayDecisionPage';
import IntercropSimulatorPage from './pages/IntercropSimulatorPage';
import FarmerMarketplacePage from './pages/FarmerMarketplacePage';
import BuyerDashboardPage from './pages/BuyerDashboardPage';

// Auxiliary Pages
import WeatherPage from './pages/WeatherPage';
import AdminDatasetsPage from './pages/AdminDatasetsPage';

import { Language, UserRole } from './types';
import { applyPageTranslation } from './utils/autoPageTranslator';

function AppShell() {
  const { currentUser } = useMarketplace();
  const [currentTab, setCurrentTab] = useState<string>('home');
  const [currentLang, setCurrentLang] = useState<Language>('ta');
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [userName, setUserName] = useState('செல்வராஜ் முனியப்பன்');
  const [userRole, setUserRole] = useState<UserRole>(currentUser.role);

  useEffect(() => {
    setUserRole(currentUser.role);
  }, [currentUser.role]);

  useEffect(() => {
    document.documentElement.lang = currentLang;
    let timer: number | null = null;
    let isTranslating = false;

    const runTranslate = async () => {
      if (isTranslating) return;
      isTranslating = true;
      try {
        await applyPageTranslation(currentLang);
      } finally {
        isTranslating = false;
      }
    };

    // Translate immediately on language or tab switch
    const initialTimer = window.setTimeout(runTranslate, 60);

    // Observe newly rendered modals, reminders, or tab content
    const observer = new MutationObserver(() => {
      if (currentLang === 'en') return;
      if (timer) window.clearTimeout(timer);
      timer = window.setTimeout(runTranslate, 220);
    });
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.clearTimeout(initialTimer);
      if (timer) window.clearTimeout(timer);
      observer.disconnect();
    };
  }, [currentLang, currentTab, currentUser.role]);

  // Scroll to top on page switch
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentTab]);

  const handleLoginSuccess = (name: string, role: UserRole) => {
    setUserName(name);
    setUserRole(role);
    setIsLoggedIn(true);
  };

  const isBuyerRole = currentUser.role === 'buyer';

  const pageContent = (
    <>
      {currentTab === 'home' && (
        <HomePage
          onNavigate={(tab) => {
            if (isBuyerRole && tab === 'dashboard') {
              setCurrentTab('buyer-dashboard');
            } else {
              setCurrentTab(tab);
            }
          }}
        />
      )}

      {/* Role-Based Routing: Buyer Workspace */}
      {isBuyerRole && currentTab !== 'home' && (
        <>
          {currentTab === 'buyer-farmers' ? (
            <BuyerDashboardPage key="farmers" initialSection="farmers" currentLang={currentLang} />
          ) : currentTab === 'buyer-bookings' ? (
            <BuyerDashboardPage key="bookings" initialSection="bookings" currentLang={currentLang} />
          ) : (
            <BuyerDashboardPage key="overview" initialSection="overview" currentLang={currentLang} />
          )}
        </>
      )}

      {/* Role-Based Routing: Farmer Workspace */}
      {!isBuyerRole && currentTab !== 'home' && (
        <>
          {currentTab === 'dashboard' && <DashboardPage onNavigate={setCurrentTab} />}
          {currentTab === 'crop-selection' && <CropSelectionPage />}
          {currentTab === 'crop-doctor' && <CropDoctorPage />}
          {currentTab === 'agro-ai' && (
            <AgroAIAssistantPage currentLang={currentLang} onSelectLang={setCurrentLang} />
          )}
          {currentTab === 'schemes' && <GovernmentSchemesPage />}
          {currentTab === 'profit-calc' && <ProfitCalculatorPage />}
          {currentTab === 'spray-advisor' && <SprayDecisionPage />}
          {currentTab === 'intercrop-sim' && <IntercropSimulatorPage />}
          {currentTab === 'farmer-marketplace' && (
            <FarmerMarketplacePage currentLang={currentLang} />
          )}

          {/* Auxiliary fallbacks */}
          {currentTab === 'weather' && <WeatherPage />}
          {currentTab === 'marketplace' && <FarmerMarketplacePage currentLang={currentLang} />}
          {currentTab === 'admin-datasets' && <AdminDatasetsPage />}
          {(currentTab === 'buyer-dashboard' ||
            currentTab === 'buyer-farmers' ||
            currentTab === 'buyer-bookings') && <DashboardPage onNavigate={setCurrentTab} />}
        </>
      )}
    </>
  );

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#F3F1E7] text-[#1A3325] selection:bg-[#397B50] selection:text-white font-sans">
      {currentTab === 'home' ? (
        <>
          <Navbar
            currentTab={currentTab}
            onSelectTab={setCurrentTab}
            currentLang={currentLang}
            onSelectLang={setCurrentLang}
            onOpenLoginModal={() => setIsAuthOpen(true)}
            isLoggedIn={isLoggedIn}
            userName={userRole === 'buyer' ? currentUser.name : userName}
          />
          <main className="flex-1">{pageContent}</main>
        </>
      ) : (
        <AppSidebarLayout
          currentTab={currentTab}
          onSelectTab={setCurrentTab}
          currentLang={currentLang}
          onSelectLang={setCurrentLang}
          onOpenLoginModal={() => setIsAuthOpen(true)}
          isLoggedIn={isLoggedIn}
        >
          <div className="flex-1">{pageContent}</div>
          <Footer onNavigate={setCurrentTab} />
        </AppSidebarLayout>
      )}

      {/* Auth Modal */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLoginSuccess={handleLoginSuccess}
        onAfterRoleChange={(newRole) => {
          setCurrentTab(newRole === 'buyer' ? 'buyer-dashboard' : 'dashboard');
        }}
      />

      {/* Shared Farmer-Buyer Real-Time Chat Modal */}
      <MarketplaceChatModal currentLang={currentLang} />
    </div>
  );
}

export default function App() {
  return (
    <FarmerProvider>
      <MarketplaceProvider>
        <AppShell />
      </MarketplaceProvider>
    </FarmerProvider>
  );
}
