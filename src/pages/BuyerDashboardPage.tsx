import React, { useState, useMemo } from 'react';
import { Language } from '../types';
import { useMarketplace } from '../context/MarketplaceContext';
import { getUILabels } from '../data/uiTranslations';
import { runAICropSearch } from '../utils/marketplaceAI';
import {
  CropStockListing,
  FarmerMarketplaceProfile,
  PreBookingRequest
} from '../types/marketplace';
import ModuleHeroBanner from '../components/ModuleHeroBanner';
import {
  Search,
  Sparkles,
  MapPin,
  ShieldCheck,
  MessageSquare,
  Calendar,
  Package,
  User,
  Eye,
  CheckCircle2,
  X,
  SlidersHorizontal,
  Building2,
  Phone,
  Mail,
  Sprout
} from 'lucide-react';

interface BuyerDashboardPageProps {
  initialSection?: 'overview' | 'farmers' | 'bookings';
  currentLang?: Language;
}

export default function BuyerDashboardPage({
  initialSection = 'overview',
  currentLang = 'en'
}: BuyerDashboardPageProps) {
  const ui = getUILabels(currentLang);
  const {
    currentUser,
    farmerProfiles,
    buyerProfiles,
    stockListings,
    preBookings,
    conversations,
    marketplaceNotifications,
    submitPreBooking,
    respondToPreBooking,
    openChatWithPartner,
    setIsChatOpen
  } = useMarketplace();

  const [section, setSection] = useState<'overview' | 'farmers' | 'bookings'>(initialSection);
  const [aiQuery, setAiQuery] = useState('');
  const [sortBy, setSortBy] = useState<'relevance' | 'qty_desc' | 'price_asc'>('relevance');

  // Farmer Directory Filters
  const [filterState, setFilterState] = useState('All');
  const [filterDistrict, setFilterDistrict] = useState('All');
  const [filterCrop, setFilterCrop] = useState('All');
  const [filterMinQty, setFilterMinQty] = useState<number>(0);
  const [filterHarvestWindow, setFilterHarvestWindow] = useState<'All' | 'available_now' | 'future'>('All');
  const [filterFarmingType, setFilterFarmingType] = useState<'All' | 'Organic (Verified)' | 'Conventional'>('All');

  // Modals
  const [selectedFarmerModal, setSelectedFarmerModal] = useState<FarmerMarketplaceProfile | null>(null);
  const [preBookListing, setPreBookListing] = useState<CropStockListing | null>(null);
  const [bookingToast, setBookingToast] = useState<string | null>(null);

  // Pre-book form state
  const [reqQty, setReqQty] = useState<number>(2);
  const [offeredPrice, setOfferedPrice] = useState<number>(24000);
  const [negPref, setNegPref] = useState<'Fixed Price' | 'Open to Negotiation' | 'Market Rate at Harvest'>(
    'Open to Negotiation'
  );
  const [deliveryLoc, setDeliveryLoc] = useState(currentUser.district || 'Thanjavur');
  const [addReq, setAddReq] = useState('');
  const [buyerContact, setBuyerContact] = useState(currentUser.phone || '');

  const myBuyer =
    buyerProfiles.find((b) => b.id === currentUser.id) || buyerProfiles[0];

  const myBookings = preBookings.filter((b) => b.buyerId === currentUser.id);
  const myConversations = conversations.filter((c) => c.buyerId === currentUser.id);
  const myNotifs = marketplaceNotifications.filter((n) => n.recipientRole === 'buyer');

  // AI Crop Search results
  const aiSearch = useMemo(() => {
    const res = runAICropSearch(aiQuery, stockListings, farmerProfiles);
    const sorted = [...res.matches];
    if (sortBy === 'qty_desc') {
      sorted.sort((a, b) => {
        const qa = a.listing.isGrowingCrop
          ? a.listing.expectedFutureQty
          : Math.max(0, a.listing.harvestedStockQty - a.listing.reservedQty);
        const qb = b.listing.isGrowingCrop
          ? b.listing.expectedFutureQty
          : Math.max(0, b.listing.harvestedStockQty - b.listing.reservedQty);
        return qb - qa;
      });
    } else if (sortBy === 'price_asc') {
      sorted.sort(
        (a, b) =>
          (a.listing.expectedPricePerUnit || 999999) - (b.listing.expectedPricePerUnit || 999999)
      );
    }
    return { parsed: res.parsed, matches: sorted };
  }, [aiQuery, stockListings, farmerProfiles, sortBy]);

  const currentStockMatches = aiSearch.matches.filter((m) => m.bucket === 'available_now');
  const futureHarvestMatches = aiSearch.matches.filter((m) => m.bucket === 'future_harvest');

  // Farmer Directory Filtering
  const filteredFarmers = useMemo(() => {
    return farmerProfiles.filter((farmer) => {
      if (filterState !== 'All' && farmer.state !== filterState) return false;
      if (filterDistrict !== 'All' && farmer.district !== filterDistrict) return false;
      if (
        filterCrop !== 'All' &&
        !farmer.cropsCultivated.some((c) => c.toLowerCase().includes(filterCrop.toLowerCase()))
      ) {
        return false;
      }
      if (filterFarmingType === 'Organic (Verified)' && !farmer.organicVerified) return false;
      if (filterFarmingType === 'Conventional' && farmer.organicVerified) return false;

      const fListings = stockListings.filter((l) => l.farmerId === farmer.id && l.status !== 'Sold');
      if (filterHarvestWindow === 'available_now') {
        const hasNow = fListings.some(
          (l) => !l.isGrowingCrop && Math.max(0, l.harvestedStockQty - l.reservedQty) > 0
        );
        if (!hasNow) return false;
      }
      if (filterHarvestWindow === 'future') {
        const hasFut = fListings.some((l) => l.isGrowingCrop || l.expectedFutureQty > 0);
        if (!hasFut) return false;
      }
      if (filterMinQty > 0) {
        const maxQty = fListings.reduce((m, l) => {
          const avail = l.isGrowingCrop
            ? l.expectedFutureQty
            : Math.max(0, l.harvestedStockQty - l.reservedQty);
          return Math.max(m, avail);
        }, 0);
        if (maxQty < filterMinQty) return false;
      }
      return true;
    });
  }, [
    farmerProfiles,
    stockListings,
    filterState,
    filterDistrict,
    filterCrop,
    filterMinQty,
    filterHarvestWindow,
    filterFarmingType
  ]);

  const handleOpenPreBook = (listing: CropStockListing) => {
    setPreBookListing(listing);
    const defaultQty = listing.isGrowingCrop
      ? Math.min(2, listing.expectedFutureQty || 1)
      : Math.min(2, Math.max(0.5, listing.harvestedStockQty - listing.reservedQty));
    setReqQty(defaultQty);
    setOfferedPrice(listing.expectedPricePerUnit || 24000);
    setDeliveryLoc(`${myBuyer.district}, ${myBuyer.state}`);
    setBuyerContact(myBuyer.phone || currentUser.phone);
    setAddReq('');
  };

  const handleSubmitPreBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!preBookListing) return;
    const res = submitPreBooking({
      listingId: preBookListing.id,
      requestedQty: reqQty,
      offeredPricePerUnit: offeredPrice,
      negotiationPreference: negPref,
      deliveryLocation: deliveryLoc,
      additionalRequirements: addReq,
      buyerContact
    });
    if (res.ok) {
      setPreBookListing(null);
      setBookingToast('Pre-booking request submitted! Awaiting farmer confirmation (stock not yet deducted).');
      setTimeout(() => setBookingToast(null), 5000);
    } else {
      setBookingToast(res.error || 'Could not submit pre-booking.');
    }
  };

  const uniqueDistricts = Array.from(new Set(farmerProfiles.map((f) => f.district)));
  const uniqueStates = Array.from(new Set(farmerProfiles.map((f) => f.state)));

  return (
    <div className="min-h-screen bg-[#F3F1E7] text-[#1A3325] pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 space-y-6">
        {bookingToast && (
          <div className="p-3.5 rounded-2xl bg-[#E5EDE0] border border-[#397B50] text-xs font-bold text-[#244C38] flex items-center justify-between shadow-sm">
            <span>{bookingToast}</span>
            <button onClick={() => setBookingToast(null)} className="cursor-pointer">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* 1. Buyer Welcome & Hero Banner */}
        <ModuleHeroBanner
          moduleNumber={10}
          moduleLabel={ui.marketplace.buyerModuleLabel}
          title={`${ui.marketplace.buyerWelcomePrefix} ${myBuyer.companyName}`}
          description={ui.marketplace.buyerHeroDesc}
          imageUrl="/dashboard-bg.jpg"
          imageAlt="Lush Indian agricultural fields for direct buyer sourcing"
        >
          <button
            onClick={() => setIsChatOpen(true)}
            className="px-4 py-2.5 rounded-xl bg-[#244C38] hover:bg-[#397B50] text-white font-bold text-xs inline-flex items-center gap-2 cursor-pointer"
          >
            <MessageSquare className="w-4 h-4 text-[#D5A64A]" />
            <span>{ui.marketplace.activeConversations} ({myConversations.length})</span>
          </button>
          <button
            onClick={() => setSection('bookings')}
            className="px-4 py-2.5 rounded-xl bg-white hover:bg-[#E5EDE0] border border-[#C6D6BE] text-[#244C38] font-bold text-xs inline-flex items-center gap-2 cursor-pointer"
          >
            <Calendar className="w-4 h-4 text-[#397B50]" />
            <span>{ui.marketplace.preBookedOrders} ({myBookings.length})</span>
          </button>
        </ModuleHeroBanner>

        {/* 2. PROMINENT AI-POWERED CROP SEARCH FOR BUYERS */}
        <div className="bg-white border-2 border-[#397B50]/40 rounded-3xl p-6 shadow-card space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-[#397B50]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{ui.marketplace.aiDiscoveryBadge}</span>
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-[#244C38]">
                {ui.marketplace.buyerSearchTitle}
              </h2>
            </div>

            <div className="flex items-center gap-2 text-xs">
              <span className="text-[#59665D] font-bold">{ui.marketplace.sortLabel}</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'relevance' | 'qty_desc' | 'price_asc')}
                className="bg-white border border-[#C6D6BE] rounded-xl px-3 py-1.5 text-xs font-bold text-[#1A3325]"
              >
                <option value="relevance">AI Relevance</option>
                <option value="qty_desc">Highest Quantity</option>
                <option value="price_asc">Lowest Price</option>
              </select>
            </div>
          </div>

          <div className="relative">
            <Search className="w-5 h-5 text-[#397B50] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={aiQuery}
              onChange={(e) => setAiQuery(e.target.value)}
              placeholder={ui.marketplace.buyerSearchPlaceholder}
              className="w-full bg-[#F3F1E7] border border-[#C6D6BE] rounded-2xl pl-12 pr-4 py-3.5 text-xs sm:text-sm text-[#1A3325] font-medium focus:ring-2 focus:ring-[#397B50]"
            />
          </div>

          {/* Quick Natural-Language Examples */}
          <div className="flex flex-wrap items-center gap-2 text-[11px]">
            <span className="font-bold text-[#59665D]">{ui.marketplace.trySearching}</span>
            {[
              'Paddy',
              'I need 5 tonnes of paddy.',
              'Find banana farmers near Thanjavur.',
              'Farmers harvesting turmeric next month.',
              'Find farmers with currently available groundnut stock.'
            ].map((sample) => (
              <button
                key={sample}
                onClick={() => setAiQuery(sample)}
                className="px-3 py-1 rounded-full bg-[#E5EDE0]/75 hover:bg-[#244C38] hover:text-white text-[#244C38] font-semibold border border-[#C6D6BE] cursor-pointer transition"
              >
                {sample}
              </button>
            ))}
          </div>

          {/* AI Query Understanding Pills */}
          {aiQuery.trim() && (
            <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px]">
              <span className="font-bold text-[#244C38]">AI Search Understanding:</span>
              {aiSearch.parsed.detectedCrop && (
                <span className="px-2.5 py-0.5 rounded-md bg-[#E5EDE0] text-[#244C38] font-bold">
                  Crop: {aiSearch.parsed.detectedCrop}
                </span>
              )}
              {aiSearch.parsed.requestedQty && (
                <span className="px-2.5 py-0.5 rounded-md bg-[#E5EDE0] text-[#244C38] font-bold">
                  Target Qty: {aiSearch.parsed.requestedQty} {aiSearch.parsed.requestedUnit}
                </span>
              )}
              {aiSearch.parsed.detectedLocation && (
                <span className="px-2.5 py-0.5 rounded-md bg-[#E5EDE0] text-[#244C38] font-bold capitalize">
                  Location: {aiSearch.parsed.detectedLocation}
                </span>
              )}
              <span className="text-[#59665D]">
                Found {currentStockMatches.length} currently harvested • {futureHarvestMatches.length} upcoming harvest
              </span>
            </div>
          )}
        </div>

        {/* 3. Buyer Section Switcher & KPI Summary */}
        <div className="grid grid-cols-2 lg:grid-cols-6 gap-3">
          <div className="bg-white border border-[#D4DFCD] rounded-2xl p-4 shadow-xs">
            <span className="text-[10px] font-bold text-[#59665D] uppercase">{ui.marketplace.kpiAvailableStock}</span>
            <div className="text-xl font-black text-[#244C38] mt-1">
              {stockListings.filter((l) => !l.isGrowingCrop && l.status !== 'Sold').length}
            </div>
          </div>
          <div className="bg-white border border-[#D4DFCD] rounded-2xl p-4 shadow-xs">
            <span className="text-[10px] font-bold text-[#59665D] uppercase">{ui.marketplace.kpiFarmersOffering}</span>
            <div className="text-xl font-black text-[#244C38] mt-1">{farmerProfiles.length}</div>
          </div>
          <div className="bg-white border border-[#D4DFCD] rounded-2xl p-4 shadow-xs">
            <span className="text-[10px] font-bold text-[#59665D] uppercase">{ui.marketplace.kpiFutureHarvests}</span>
            <div className="text-xl font-black text-[#8A6748] mt-1">
              {stockListings.filter((l) => l.isGrowingCrop || l.expectedFutureQty > 0).length}
            </div>
          </div>
          <div className="bg-white border border-[#D4DFCD] rounded-2xl p-4 shadow-xs">
            <span className="text-[10px] font-bold text-[#59665D] uppercase">{ui.marketplace.kpiPreBookedOrders}</span>
            <div className="text-xl font-black text-[#397B50] mt-1">{myBookings.length}</div>
          </div>
          <div className="bg-white border border-[#D4DFCD] rounded-2xl p-4 shadow-xs">
            <span className="text-[10px] font-bold text-[#59665D] uppercase">{ui.marketplace.kpiPendingEnquiries}</span>
            <div className="text-xl font-black text-[#244C38] mt-1">
              {myBookings.filter((b) => b.status === 'Awaiting Farmer Confirmation' || b.status === 'Negotiation').length}
            </div>
          </div>
          <div className="bg-white border border-[#D4DFCD] rounded-2xl p-4 shadow-xs">
            <span className="text-[10px] font-bold text-[#59665D] uppercase">{ui.marketplace.kpiActiveChats}</span>
            <div className="text-xl font-black text-[#244C38] mt-1">{myConversations.length}</div>
          </div>
        </div>

        {/* Navigation Pills */}
        <div className="flex flex-wrap items-center gap-2 bg-white border border-[#D4DFCD] rounded-2xl p-2 shadow-xs">
          <button
            onClick={() => setSection('overview')}
            className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer transition ${
              section === 'overview' ? 'bg-[#244C38] text-white' : 'text-[#344A3D] hover:bg-[#E5EDE0]'
            }`}
          >
            {ui.marketplace.tabAiResults} ({aiSearch.matches.length})
          </button>
          <button
            onClick={() => setSection('farmers')}
            className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer transition ${
              section === 'farmers' ? 'bg-[#244C38] text-white' : 'text-[#344A3D] hover:bg-[#E5EDE0]'
            }`}
          >
            {ui.marketplace.tabFarmerDirectory} ({filteredFarmers.length})
          </button>
          <button
            onClick={() => setSection('bookings')}
            className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer transition ${
              section === 'bookings' ? 'bg-[#244C38] text-white' : 'text-[#344A3D] hover:bg-[#E5EDE0]'
            }`}
          >
            {ui.marketplace.tabPreBookings} ({myBookings.length})
          </button>
        </div>

        {/* =========================================================================
            SECTION 1: AI SEARCH RESULTS (CURRENT STOCK vs FUTURE HARVEST)
           ========================================================================= */}
        {section === 'overview' && (
          <div className="space-y-6">
            {aiSearch.matches.length === 0 ? (
              <div className="bg-white border border-[#D4DFCD] rounded-3xl p-10 text-center space-y-2">
                <Package className="w-10 h-10 text-[#8EAD83] mx-auto" />
                <h3 className="text-base font-black text-[#244C38]">No matching registered crop listings found</h3>
                <p className="text-xs text-[#59665D]">
                  No farmers have currently listed stock or growing crops matching "{aiQuery}". Try searching another crop like Paddy, Banana, Groundnut, or Turmeric.
                </p>
              </div>
            ) : (
              <>
                {/* 1A. CURRENTLY HARVESTED AVAILABLE STOCK */}
                {currentStockMatches.length > 0 && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-black text-[#244C38] uppercase tracking-wider flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#397B50]" />
                        <span>{ui.marketplace.harvestedAvailableHeading} ({currentStockMatches.length})</span>
                      </h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      {currentStockMatches.map(({ listing, farmer, matchReason }) => {
                        const remaining = Math.max(0, listing.harvestedStockQty - listing.reservedQty);
                        return (
                          <div
                            key={listing.id}
                            className="bg-white border border-[#C6D6BE] rounded-3xl p-5 shadow-card space-y-4"
                          >
                            <div className="flex items-start gap-4">
                              <img
                                src={listing.photoUrl}
                                alt={listing.cropName}
                                className="w-20 h-20 rounded-2xl object-cover border border-[#C6D6BE] shrink-0"
                              />
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between gap-2">
                                  <h4 className="text-base font-black text-[#1A3325] truncate">
                                    {listing.cropName} — {listing.variety}
                                  </h4>
                                  <span className="px-2.5 py-0.5 rounded-full bg-[#E5EDE0] text-[#244C38] text-[10px] font-bold shrink-0">
                                    {listing.status}
                                  </span>
                                </div>
                                <p className="text-xs font-bold text-[#397B50]">
                                  Farmer: {listing.farmerName} • {listing.district}, {listing.state}
                                </p>
                                <p className="text-[11px] text-[#59665D] mt-0.5">{listing.qualityGrade}</p>
                              </div>
                            </div>

                            {matchReason && (
                              <div className="px-3 py-2 rounded-xl bg-[#E5EDE0]/65 border border-[#C6D6BE] text-[11px] text-[#244C38] font-semibold">
                                <strong>AI Match:</strong> {matchReason}
                              </div>
                            )}

                            <div className="grid grid-cols-3 gap-2 bg-[#F3F1E7] p-3 rounded-2xl border border-[#D4DFCD] text-xs text-center">
                              <div>
                                <span className="text-[10px] text-[#59665D] block">{ui.marketplace.availableNowLabel}</span>
                                <strong className="text-[#244C38]">
                                  {remaining} {listing.unit}
                                </strong>
                              </div>
                              <div>
                                <span className="text-[10px] text-[#59665D] block">{ui.marketplace.nextHarvestLabel}</span>
                                <strong className="text-[#8A6748]">
                                  {listing.expectedFutureQty > 0
                                    ? `${listing.expectedFutureQty} ${listing.unit}`
                                    : '—'}
                                </strong>
                              </div>
                              <div>
                                <span className="text-[10px] text-[#59665D] block">{ui.marketplace.expectedPriceLabel}</span>
                                <strong className="text-[#1A3325]">
                                  {listing.expectedPricePerUnit
                                    ? `₹${listing.expectedPricePerUnit.toLocaleString('en-IN')}`
                                    : 'Negotiable'}
                                </strong>
                              </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-2 pt-1">
                              {farmer && (
                                <button
                                  onClick={() => setSelectedFarmerModal(farmer)}
                                  className="px-3 py-2 rounded-xl bg-[#F3F1E7] hover:bg-[#E5EDE0] border border-[#C6D6BE] text-[#244C38] text-xs font-bold flex items-center gap-1 cursor-pointer"
                                >
                                  <Eye className="w-3.5 h-3.5" />
                                  <span>{ui.marketplace.viewFarmer}</span>
                                </button>
                              )}
                              <button
                                onClick={() =>
                                  openChatWithPartner({
                                    partnerRole: 'farmer',
                                    partnerId: listing.farmerId,
                                    listingId: listing.id,
                                    cropContext: `${listing.cropName} (${listing.variety})`
                                  })
                                }
                                className="px-3 py-2 rounded-xl bg-white hover:bg-[#E5EDE0] border border-[#C6D6BE] text-[#244C38] text-xs font-bold flex items-center gap-1 cursor-pointer"
                              >
                                <MessageSquare className="w-3.5 h-3.5 text-[#397B50]" />
                                <span>{ui.marketplace.chatWithFarmer}</span>
                              </button>
                              <button
                                onClick={() => handleOpenPreBook(listing)}
                                className="ml-auto px-4 py-2 rounded-xl bg-[#244C38] hover:bg-[#397B50] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                              >
                                <Calendar className="w-3.5 h-3.5 text-[#D5A64A]" />
                                <span>{ui.marketplace.preBookProduct}</span>
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* 1B. GROWING CROPS / FUTURE HARVEST */}
                {futureHarvestMatches.length > 0 && (
                  <div className="space-y-3">
                    <h3 className="text-sm font-black text-[#8A6748] uppercase tracking-wider flex items-center gap-2">
                      <Sprout className="w-4 h-4 text-[#8A6748]" />
                      <span>{ui.marketplace.futureHarvestHeading} ({futureHarvestMatches.length})</span>
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      {futureHarvestMatches.map(({ listing, farmer, matchReason }) => (
                        <div
                          key={listing.id}
                          className="bg-white border border-[#D5A64A]/50 rounded-3xl p-5 shadow-card space-y-4"
                        >
                          <div className="flex items-start gap-4">
                            <img
                              src={listing.photoUrl}
                              alt={listing.cropName}
                              className="w-20 h-20 rounded-2xl object-cover border border-[#D5A64A]/40 shrink-0"
                            />
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between gap-2">
                                <h4 className="text-base font-black text-[#1A3325] truncate">
                                  {listing.cropName} — {listing.variety}
                                </h4>
                                <span className="px-2.5 py-0.5 rounded-full bg-[#FFF8E7] text-[#8A6748] border border-[#D5A64A]/40 text-[10px] font-bold shrink-0">
                                  Growing – Future Harvest
                                </span>
                              </div>
                              <p className="text-xs font-bold text-[#397B50]">
                                Farmer: {listing.farmerName} • {listing.district}, {listing.state}
                              </p>
                              <p className="text-[11px] text-[#59665D] mt-0.5">
                                Expected Harvest: <strong>{listing.expectedHarvestDate}</strong>
                              </p>
                            </div>
                          </div>

                          {matchReason && (
                            <div className="px-3 py-2 rounded-xl bg-[#FFF8E7] border border-[#D5A64A]/40 text-[11px] text-[#5C4115] font-semibold">
                              <strong>AI Match:</strong> {matchReason}
                            </div>
                          )}

                          <div className="grid grid-cols-3 gap-2 bg-[#F3F1E7] p-3 rounded-2xl border border-[#D4DFCD] text-xs text-center">
                            <div>
                              <span className="text-[10px] text-[#59665D] block">Available Now</span>
                              <strong className="text-[#59665D]">0 (Growing)</strong>
                            </div>
                            <div>
                              <span className="text-[10px] text-[#59665D] block">Est. Production</span>
                              <strong className="text-[#8A6748]">
                                {listing.expectedFutureQty} {listing.unit}
                              </strong>
                            </div>
                            <div>
                              <span className="text-[10px] text-[#59665D] block">Target Price</span>
                              <strong className="text-[#1A3325]">
                                {listing.expectedPricePerUnit
                                  ? `₹${listing.expectedPricePerUnit.toLocaleString('en-IN')}`
                                  : 'Negotiable'}
                              </strong>
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-2 pt-1">
                            {farmer && (
                              <button
                                onClick={() => setSelectedFarmerModal(farmer)}
                                className="px-3 py-2 rounded-xl bg-[#F3F1E7] hover:bg-[#E5EDE0] border border-[#C6D6BE] text-[#244C38] text-xs font-bold flex items-center gap-1 cursor-pointer"
                              >
                                <Eye className="w-3.5 h-3.5" />
                                <span>View Farmer</span>
                              </button>
                            )}
                            <button
                              onClick={() =>
                                openChatWithPartner({
                                  partnerRole: 'farmer',
                                  partnerId: listing.farmerId,
                                  listingId: listing.id,
                                  cropContext: `${listing.cropName} (Future Harvest)`
                                })
                              }
                              className="px-3 py-2 rounded-xl bg-white hover:bg-[#E5EDE0] border border-[#C6D6BE] text-[#244C38] text-xs font-bold flex items-center gap-1 cursor-pointer"
                            >
                              <MessageSquare className="w-3.5 h-3.5 text-[#397B50]" />
                              <span>Chat</span>
                            </button>
                            <button
                              onClick={() => handleOpenPreBook(listing)}
                              className="ml-auto px-4 py-2 rounded-xl bg-[#244C38] hover:bg-[#397B50] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                            >
                              <Calendar className="w-3.5 h-3.5 text-[#D5A64A]" />
                              <span>{ui.marketplace.preBookHarvest}</span>
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}

            {/* Recent Marketplace Activity */}
            {myNotifs.length > 0 && (
              <div className="bg-white border border-[#D4DFCD] rounded-3xl p-5 space-y-2.5">
                <h4 className="text-xs font-black text-[#244C38] uppercase tracking-wider">
                  Recent Buyer Marketplace Activity
                </h4>
                <div className="space-y-1.5">
                  {myNotifs.slice(0, 4).map((n) => (
                    <div
                      key={n.id}
                      className="text-xs bg-[#F3F1E7] border border-[#D4DFCD] px-3.5 py-2 rounded-xl flex items-center justify-between gap-3"
                    >
                      <span>
                        <strong className="text-[#244C38]">{n.title}:</strong> {n.message}
                      </span>
                      <span className="text-[10px] text-[#59665D] shrink-0">{n.createdAt}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* =========================================================================
            SECTION 2: FARMER DISCOVERY DIRECTORY
           ========================================================================= */}
        {section === 'farmers' && (
          <div className="space-y-5">
            {/* Multi-Filter Bar */}
            <div className="bg-white border border-[#D4DFCD] rounded-3xl p-4 sm:p-5 shadow-xs space-y-3">
              <div className="flex items-center gap-2 text-xs font-black text-[#244C38] uppercase tracking-wider">
                <SlidersHorizontal className="w-4 h-4 text-[#397B50]" />
                <span>Filter Registered Farmers</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 text-xs">
                <select
                  value={filterState}
                  onChange={(e) => setFilterState(e.target.value)}
                  className="bg-white border border-[#C6D6BE] rounded-xl px-3 py-2 text-[#1A3325] font-semibold"
                >
                  <option value="All">All States</option>
                  {uniqueStates.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>

                <select
                  value={filterDistrict}
                  onChange={(e) => setFilterDistrict(e.target.value)}
                  className="bg-white border border-[#C6D6BE] rounded-xl px-3 py-2 text-[#1A3325] font-semibold"
                >
                  <option value="All">All Districts</option>
                  {uniqueDistricts.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>

                <select
                  value={filterCrop}
                  onChange={(e) => setFilterCrop(e.target.value)}
                  className="bg-white border border-[#C6D6BE] rounded-xl px-3 py-2 text-[#1A3325] font-semibold"
                >
                  <option value="All">All Crops</option>
                  <option value="Paddy">Paddy</option>
                  <option value="Banana">Banana</option>
                  <option value="Groundnut">Groundnut</option>
                  <option value="Turmeric">Turmeric</option>
                  <option value="Sugarcane">Sugarcane</option>
                  <option value="Coconut">Coconut</option>
                </select>

                <select
                  value={filterHarvestWindow}
                  onChange={(e) => setFilterHarvestWindow(e.target.value as 'All' | 'available_now' | 'future')}
                  className="bg-white border border-[#C6D6BE] rounded-xl px-3 py-2 text-[#1A3325] font-semibold"
                >
                  <option value="All">All Harvest Periods</option>
                  <option value="available_now">Available Stock Now</option>
                  <option value="future">Upcoming Future Harvest</option>
                </select>

                <select
                  value={filterFarmingType}
                  onChange={(e) => setFilterFarmingType(e.target.value as 'All' | 'Organic (Verified)' | 'Conventional')}
                  className="bg-white border border-[#C6D6BE] rounded-xl px-3 py-2 text-[#1A3325] font-semibold"
                >
                  <option value="All">All Farming Types</option>
                  <option value="Organic (Verified)">Organic (Verified Only)</option>
                  <option value="Conventional">Conventional</option>
                </select>

                <input
                  type="number"
                  min="0"
                  step="0.5"
                  value={filterMinQty || ''}
                  onChange={(e) => setFilterMinQty(parseFloat(e.target.value) || 0)}
                  placeholder="Min qty (tonnes)"
                  className="bg-white border border-[#C6D6BE] rounded-xl px-3 py-2 text-[#1A3325]"
                />
              </div>
            </div>

            {/* Farmer Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredFarmers.map((farmer) => {
                const fListings = stockListings.filter((l) => l.farmerId === farmer.id && l.status !== 'Sold');
                const currentAvail = fListings
                  .filter((l) => !l.isGrowingCrop)
                  .reduce((s, l) => s + Math.max(0, l.harvestedStockQty - l.reservedQty), 0);
                const nextHarvest = fListings[0]?.expectedHarvestDate || farmer.fields[0]?.expectedHarvestDate || 'TBD';

                return (
                  <div
                    key={farmer.id}
                    className="bg-white border border-[#D4DFCD] rounded-3xl p-5 shadow-card flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center gap-3.5">
                        <img
                          src={farmer.avatarUrl}
                          alt={farmer.name}
                          className="w-14 h-14 rounded-2xl object-cover border border-[#C6D6BE] shrink-0"
                        />
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <h4 className="text-base font-black text-[#1A3325] truncate">{farmer.name}</h4>
                            {farmer.verifiedFarmer && (
                              <span title="Verified Farmer">
                                <ShieldCheck className="w-4 h-4 text-[#397B50] shrink-0" />
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-[#59665D] flex items-center gap-1">
                            <MapPin className="w-3 h-3 text-[#8A6748]" />
                            <span>
                              {farmer.village}, {farmer.district}, {farmer.state}
                            </span>
                          </p>
                          <span className="inline-block mt-1 px-2 py-0.5 rounded-full bg-[#E5EDE0] text-[#244C38] text-[10px] font-bold">
                            {farmer.organicVerified ? 'Organic (Verified)' : farmer.farmingType}
                          </span>
                        </div>
                      </div>

                      <div className="bg-[#F3F1E7] border border-[#D4DFCD] rounded-2xl p-3 space-y-2 text-xs">
                        <div className="flex flex-wrap gap-1">
                          {farmer.cropsCultivated.map((c, idx) => (
                            <span
                              key={idx}
                              className="px-2 py-0.5 rounded-md bg-white border border-[#C6D6BE] text-[#244C38] font-bold text-[10px]"
                            >
                              {c}
                            </span>
                          ))}
                        </div>
                        <div className="grid grid-cols-2 gap-2 pt-1.5 border-t border-[#D4DFCD]">
                          <div>
                            <span className="text-[10px] text-[#59665D] block">Harvested Stock:</span>
                            <strong className="text-[#244C38]">{currentAvail.toFixed(1)} tonnes</strong>
                          </div>
                          <div>
                            <span className="text-[10px] text-[#59665D] block">Expected Harvest:</span>
                            <strong className="text-[#1A3325]">{nextHarvest}</strong>
                          </div>
                          {farmer.privacy.showExperienceAndLand && (
                            <>
                              <div>
                                <span className="text-[10px] text-[#59665D] block">Experience:</span>
                                <strong className="text-[#1A3325]">{farmer.farmingExperienceYears} Yrs</strong>
                              </div>
                              <div>
                                <span className="text-[10px] text-[#59665D] block">Cultivated Land:</span>
                                <strong className="text-[#1A3325]">{farmer.totalCultivatedAcres} Acres</strong>
                              </div>
                            </>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setSelectedFarmerModal(farmer)}
                        className="flex-1 py-2 rounded-xl bg-[#F3F1E7] hover:bg-[#E5EDE0] border border-[#C6D6BE] text-[#244C38] text-xs font-bold flex items-center justify-center gap-1 cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>View Profile</span>
                      </button>
                      <button
                        onClick={() =>
                          openChatWithPartner({
                            partnerRole: 'farmer',
                            partnerId: farmer.id,
                            cropContext: farmer.cropsCultivated[0]
                          })
                        }
                        className="flex-1 py-2 rounded-xl bg-[#244C38] hover:bg-[#397B50] text-white text-xs font-bold flex items-center justify-center gap-1 cursor-pointer"
                      >
                        <MessageSquare className="w-3.5 h-3.5 text-[#D5A64A]" />
                        <span>Chat</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* =========================================================================
            SECTION 3: BUYER PRE-BOOKINGS & ORDERS
           ========================================================================= */}
        {section === 'bookings' && (
          <div className="space-y-4">
            {myBookings.length === 0 ? (
              <div className="bg-white border border-[#D4DFCD] rounded-3xl p-10 text-center space-y-2">
                <Calendar className="w-10 h-10 text-[#8EAD83] mx-auto" />
                <h3 className="text-sm font-black text-[#244C38]">No Pre-Bookings Submitted Yet</h3>
                <p className="text-xs text-[#59665D]">
                  Search for crops above and click <strong>Pre-Book Product</strong> on any farmer listing to send a request.
                </p>
              </div>
            ) : (
              myBookings.map((bk: PreBookingRequest) => (
                <div key={bk.id} className="bg-white border border-[#D4DFCD] rounded-3xl p-5 shadow-card space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E5EDE0] pb-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-base font-black text-[#244C38]">
                          {bk.cropName} ({bk.variety}) — {bk.requestedQty} {bk.unit}
                        </h4>
                        <span className="px-2.5 py-0.5 rounded-full bg-[#E5EDE0] text-[#244C38] text-[10px] font-bold">
                          {bk.status}
                        </span>
                      </div>
                      <p className="text-xs text-[#59665D]">
                        Farmer: <strong>{bk.farmerName}</strong> • Delivery: {bk.deliveryLocation} • Harvest: {bk.expectedHarvestDate}
                      </p>
                    </div>
                    <div className="text-xs font-bold text-[#244C38]">
                      {bk.farmerCounterPrice
                        ? `Counter Offer: ₹${bk.farmerCounterPrice.toLocaleString('en-IN')}/${bk.unit} (${bk.farmerCounterQty || bk.requestedQty} ${bk.unit})`
                        : bk.offeredPricePerUnit
                        ? `Offered: ₹${bk.offeredPricePerUnit.toLocaleString('en-IN')}/${bk.unit}`
                        : bk.negotiationPreference}
                    </div>
                  </div>

                  <div className="space-y-1 text-[11px] text-[#59665D]">
                    {bk.statusHistory.map((st, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <strong className="text-[#244C38]">{st.status}:</strong>
                        <span>{st.note}</span>
                        <span className="ml-auto opacity-75">{st.timestamp}</span>
                      </div>
                    ))}
                  </div>

                  {bk.status === 'Negotiation' && (
                    <div className="flex gap-2 pt-2">
                      <button
                        onClick={() => respondToPreBooking(bk.id, 'confirm')}
                        className="px-4 py-2 rounded-xl bg-[#244C38] text-white text-xs font-bold cursor-pointer"
                      >
                        Accept Farmer Counter-Offer & Confirm
                      </button>
                      <button
                        onClick={() => respondToPreBooking(bk.id, 'cancel')}
                        className="px-4 py-2 rounded-xl bg-rose-50 text-[#B42318] text-xs font-bold cursor-pointer"
                      >
                        Cancel Request
                      </button>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {/* =========================================================================
          MODAL: DETAILED FARMER PROFILE FOR BUYERS (PRIVACY-RESPECTED)
         ========================================================================= */}
      {selectedFarmerModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A3325]/60 backdrop-blur-sm">
          <div className="bg-white border border-[#C6D6BE] rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-7 space-y-5 shadow-2xl relative">
            <button
              onClick={() => setSelectedFarmerModal(null)}
              className="absolute top-5 right-5 p-1.5 rounded-xl bg-[#F3F1E7] text-[#244C38] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {/* 1. FARMER INFORMATION */}
            <div className="flex items-center gap-4 border-b border-[#E5EDE0] pb-4">
              <img
                src={selectedFarmerModal.avatarUrl}
                alt={selectedFarmerModal.name}
                className="w-16 h-16 rounded-2xl object-cover border border-[#C6D6BE]"
              />
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-xl font-black text-[#244C38]">{selectedFarmerModal.name}</h3>
                  {selectedFarmerModal.verifiedFarmer && (
                    <span className="px-2 py-0.5 rounded-full bg-[#E5EDE0] text-[#244C38] text-[10px] font-bold">
                      {selectedFarmerModal.verificationSource}
                    </span>
                  )}
                </div>
                <p className="text-xs text-[#59665D]">
                  {selectedFarmerModal.village}, {selectedFarmerModal.district}, {selectedFarmerModal.state}
                </p>
                <div className="flex flex-wrap gap-3 mt-1 text-xs text-[#344A3D]">
                  <span className="flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5 text-[#397B50]" />
                    {selectedFarmerModal.privacy.showPhone ? selectedFarmerModal.phone : 'Hidden by farmer privacy'}
                  </span>
                  <span className="flex items-center gap-1">
                    <Mail className="w-3.5 h-3.5 text-[#397B50]" />
                    {selectedFarmerModal.privacy.showEmail ? selectedFarmerModal.email : 'Hidden by farmer privacy'}
                  </span>
                </div>
              </div>
            </div>

            {selectedFarmerModal.privacy.showExperienceAndLand && (
              <div className="grid grid-cols-3 gap-3 text-xs bg-[#F3F1E7] p-3.5 rounded-2xl border border-[#D4DFCD]">
                <div>
                  <span className="text-[#59665D] block">Experience</span>
                  <strong className="text-[#1A3325]">{selectedFarmerModal.farmingExperienceYears} Years</strong>
                </div>
                <div>
                  <span className="text-[#59665D] block">Total Cultivated Land</span>
                  <strong className="text-[#1A3325]">{selectedFarmerModal.totalCultivatedAcres} Acres</strong>
                </div>
                <div>
                  <span className="text-[#59665D] block">Farming Type</span>
                  <strong className="text-[#244C38]">{selectedFarmerModal.farmingType}</strong>
                </div>
              </div>
            )}

            {/* 2. FIELD INFORMATION */}
            <div className="space-y-2">
              <h4 className="text-xs font-black text-[#244C38] uppercase tracking-wider">
                Field Information ({selectedFarmerModal.fields.length} Plots)
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {selectedFarmerModal.fields.map((f) => (
                  <div key={f.fieldId} className="p-3.5 rounded-2xl bg-[#FAFBF7] border border-[#D4DFCD] text-xs space-y-1">
                    <div className="flex justify-between font-black text-[#244C38]">
                      <span>{f.fieldName} (#{f.fieldNumber})</span>
                      <span>{f.areaAcres} Ac</span>
                    </div>
                    <p className="text-[#344A3D]">
                      <strong>Crop:</strong> {f.currentCrop} ({f.cropVariety})
                    </p>
                    <p className="text-[#59665D]">
                      <strong>Soil:</strong> {f.soilType} • <strong>Stage:</strong> {f.growthStage}
                    </p>
                    <p className="text-[#59665D]">
                      <strong>Sown:</strong> {f.sowingDate} • <strong>Est. Harvest:</strong> {f.expectedHarvestDate}
                    </p>
                    {selectedFarmerModal.privacy.showExactPlotLocation && (
                      <p className="text-[#8A6748]">
                        <strong>Plot Location:</strong> {f.exactLocation}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* 3. CROP STOCK INFORMATION */}
            <div className="space-y-2">
              <h4 className="text-xs font-black text-[#244C38] uppercase tracking-wider">
                Crop Stock & Future Harvest Information
              </h4>
              <div className="space-y-2.5">
                {stockListings
                  .filter((l) => l.farmerId === selectedFarmerModal.id && l.status !== 'Unavailable')
                  .map((l) => {
                    const remaining = Math.max(
                      0,
                      (l.isGrowingCrop ? l.expectedFutureQty : l.harvestedStockQty) - l.reservedQty
                    );
                    return (
                      <div
                        key={l.id}
                        className="p-3.5 rounded-2xl bg-[#F3F1E7] border border-[#C6D6BE] text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div className="space-y-0.5">
                          <strong className="text-[#1A3325] text-sm">
                            {l.cropName} ({l.variety}) — {l.status}
                          </strong>
                          <p className="text-[#59665D]">
                            Harvested Available: <strong>{l.isGrowingCrop ? 0 : Math.max(0, l.harvestedStockQty - l.reservedQty)} {l.unit}</strong> • Est. Future: <strong>{l.expectedFutureQty} {l.unit}</strong> • Committed: <strong>{l.reservedQty} {l.unit}</strong> • Remaining: <strong>{remaining} {l.unit}</strong>
                          </p>
                          <p className="text-[#59665D]">
                            Expected Harvest: {l.expectedHarvestDate} • Grade: {l.qualityGrade}
                          </p>
                        </div>
                        <button
                          onClick={() => {
                            setSelectedFarmerModal(null);
                            handleOpenPreBook(l);
                          }}
                          className="px-4 py-2 rounded-xl bg-[#244C38] text-white font-bold shrink-0 cursor-pointer"
                        >
                          Pre-Book
                        </button>
                      </div>
                    );
                  })}
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-[#E5EDE0]">
              <button
                onClick={() => setSelectedFarmerModal(null)}
                className="px-4 py-2 rounded-xl bg-[#F3F1E7] text-[#344A3D] text-xs font-bold cursor-pointer"
              >
                Close
              </button>
              <button
                onClick={() => {
                  const f = selectedFarmerModal;
                  setSelectedFarmerModal(null);
                  openChatWithPartner({
                    partnerRole: 'farmer',
                    partnerId: f.id,
                    cropContext: f.cropsCultivated[0]
                  });
                }}
                className="px-5 py-2 rounded-xl bg-[#244C38] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <MessageSquare className="w-4 h-4 text-[#D5A64A]" />
                <span>Chat with Farmer</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          MODAL: PRE-BOOK PRODUCT FORM
         ========================================================================= */}
      {preBookListing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A3325]/60 backdrop-blur-sm">
          <form
            onSubmit={handleSubmitPreBook}
            className="bg-white border border-[#C6D6BE] rounded-3xl max-w-lg w-full p-6 space-y-4 shadow-2xl relative"
          >
            <button
              type="button"
              onClick={() => setPreBookListing(null)}
              className="absolute top-5 right-5 p-1.5 rounded-xl bg-[#F3F1E7] text-[#244C38] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-[#397B50]">
                Pre-Booking Request
              </span>
              <h3 className="text-lg font-black text-[#244C38]">
                {preBookListing.cropName} ({preBookListing.variety})
              </h3>
              <p className="text-xs text-[#59665D]">
                Farmer: <strong>{preBookListing.farmerName}</strong> • Expected Harvest: {preBookListing.expectedHarvestDate}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block font-bold text-[#244C38] mb-1">
                  Requested Quantity ({preBookListing.unit})
                </label>
                <input
                  type="number"
                  step="0.1"
                  min="0.1"
                  required
                  value={reqQty}
                  onChange={(e) => setReqQty(parseFloat(e.target.value) || 0)}
                  className="w-full bg-white border border-[#C6D6BE] rounded-xl px-3 py-2 text-[#1A3325]"
                />
              </div>

              <div>
                <label className="block font-bold text-[#244C38] mb-1">
                  Offered Price (₹ per {preBookListing.unit})
                </label>
                <input
                  type="number"
                  min="0"
                  value={offeredPrice}
                  onChange={(e) => setOfferedPrice(parseFloat(e.target.value) || 0)}
                  className="w-full bg-white border border-[#C6D6BE] rounded-xl px-3 py-2 text-[#1A3325]"
                />
              </div>

              <div>
                <label className="block font-bold text-[#244C38] mb-1">Price Preference</label>
                <select
                  value={negPref}
                  onChange={(e) =>
                    setNegPref(
                      e.target.value as 'Fixed Price' | 'Open to Negotiation' | 'Market Rate at Harvest'
                    )
                  }
                  className="w-full bg-white border border-[#C6D6BE] rounded-xl px-3 py-2 text-[#1A3325]"
                >
                  <option value="Open to Negotiation">Open to Negotiation</option>
                  <option value="Fixed Price">Fixed Price</option>
                  <option value="Market Rate at Harvest">Market Rate at Harvest</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-[#244C38] mb-1">Delivery Location</label>
                <input
                  type="text"
                  required
                  value={deliveryLoc}
                  onChange={(e) => setDeliveryLoc(e.target.value)}
                  className="w-full bg-white border border-[#C6D6BE] rounded-xl px-3 py-2 text-[#1A3325]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block font-bold text-[#244C38] mb-1">Buyer Contact Information</label>
                <input
                  type="text"
                  required
                  value={buyerContact}
                  onChange={(e) => setBuyerContact(e.target.value)}
                  className="w-full bg-white border border-[#C6D6BE] rounded-xl px-3 py-2 text-[#1A3325]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block font-bold text-[#244C38] mb-1">Additional Requirements</label>
                <textarea
                  rows={2}
                  value={addReq}
                  onChange={(e) => setAddReq(e.target.value)}
                  placeholder="Moisture limit, gunny bag packaging, farm-gate pickup date..."
                  className="w-full bg-white border border-[#C6D6BE] rounded-xl px-3 py-2 text-[#1A3325]"
                />
              </div>
            </div>

            <div className="p-3 rounded-xl bg-[#FFF8E7] border border-[#D5A64A]/40 text-[11px] text-[#5C4115]">
              Note: Submitting a pre-booking request does not deduct stock or process payment. Stock is reserved only after farmer confirmation.
            </div>

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setPreBookListing(null)}
                className="px-4 py-2 rounded-xl bg-[#F3F1E7] text-[#344A3D] text-xs font-bold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-[#244C38] hover:bg-[#397B50] text-white text-xs font-bold cursor-pointer"
              >
                Submit Pre-Booking Request
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
