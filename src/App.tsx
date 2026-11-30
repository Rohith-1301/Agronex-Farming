import React, { useState, useEffect } from 'react';
import { FarmerProvider } from './context/FarmerContext';
import Navbar from './components/Navbar';
import AppSidebarLayout from './components/AppSidebarLayout';
import Footer from './components/Footer';
import AuthModal from './components/AuthModal';

// 6 Core Modules Pages
import HomePage from './pages/HomePage';
import DashboardPage from './pages/DashboardPage';
import CropSelectionPage from './pages/CropSelectionPage';
import CropDoctorPage from './pages/CropDoctorPage';
import AgroAIAssistantPage from './pages/AgroAIAssistantPage';
import GovernmentSchemesPage from './pages/GovernmentSchemesPage';
import ProfitCalculatorPage from './pages/ProfitCalculatorPage';
import SprayDecisionPage from './pages/SprayDecisionPage';
import IntercropSimulatorPage from './pages/IntercropSimulatorPage';

// Auxiliary Pages
import WeatherPage from './pages/WeatherPage';
import MarketplacePage from './pages/MarketplacePage';
import AdminDatasetsPage from './pages/AdminDatasetsPage';

import { Language, UserRole } from './types';

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>('home');
  const [currentLang, setCurrentLang] = useState<Language>('ta');
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [userName, setUserName] = useState('செல்வராஜ் முனியப்பன்');
  const [userRole, setUserRole] = useState<UserRole>('farmer');

  // Scroll to top on page switch
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentTab]);

  const handleLoginSuccess = (name: string, role: UserRole) => {
    setUserName(name);
    setUserRole(role);
    setIsLoggedIn(true);
  };

  const pageContent = (
    <>
      {currentTab === 'home' && <HomePage onNavigate={setCurrentTab} />}
      {currentTab === 'dashboard' && <DashboardPage onNavigate={setCurrentTab} />}
      {currentTab === 'crop-selection' && <CropSelectionPage />}
      {currentTab === 'crop-doctor' && <CropDoctorPage />}
      {currentTab === 'agro-ai' && <AgroAIAssistantPage />}
      {currentTab === 'schemes' && <GovernmentSchemesPage />}
      {currentTab === 'profit-calc' && <ProfitCalculatorPage />}
      {currentTab === 'spray-advisor' && <SprayDecisionPage />}
      {currentTab === 'intercrop-sim' && <IntercropSimulatorPage />}

      {/* Auxiliary fallbacks */}
      {currentTab === 'weather' && <WeatherPage />}
      {currentTab === 'marketplace' && <MarketplacePage />}
      {currentTab === 'admin-datasets' && <AdminDatasetsPage />}
    </>
  );

  return (
    <FarmerProvider>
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
              userName={userName}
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
        />
      </div>
    </FarmerProvider>
  );
}
