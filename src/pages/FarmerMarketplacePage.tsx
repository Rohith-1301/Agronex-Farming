import React, { useState } from 'react';
import { Language } from '../types';
import { useFarmer } from '../context/FarmerContext';
import { useMarketplace } from '../context/MarketplaceContext';
import { getUILabels } from '../data/uiTranslations';
import { BuyerCategory, BuyerMarketplaceProfile, StockStatus, StockUnit } from '../types/marketplace';
import ModuleHeroBanner from '../components/ModuleHeroBanner';
import { getFieldCropImage } from '../utils/cropImages';
import {
  Store,
  Search,
  MapPin,
  ShieldCheck,
  MessageSquare,
  Eye,
  Plus,
  Package,
  Calendar,
  Phone,
  Mail,
  CheckCircle2,
  XCircle,
  Edit3,
  Trash2,
  PauseCircle,
  Lock,
  X,
  Upload
} from 'lucide-react';

export default function FarmerMarketplacePage({ currentLang = 'en' }: { currentLang?: Language }) {
  const ui = getUILabels(currentLang);
  const { fields } = useFarmer();
  const {
    currentUser,
    farmerProfiles,
    buyerProfiles,
    stockListings,
    preBookings,
    updateMyFarmerPrivacy,
    addCropListing,
    updateCropListing,
    deleteCropListing,
    respondToPreBooking,
    openChatWithPartner,
    setIsChatOpen,
    conversations
  } = useMarketplace();

  const [activeSubTab, setActiveSubTab] = useState<'buyers' | 'stock' | 'bookings'>('buyers');
  const [searchBuyer, setSearchBuyer] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'All' | BuyerCategory>('All');
  const [selectedBuyerModal, setSelectedBuyerModal] = useState<BuyerMarketplaceProfile | null>(null);

  // Add Stock Listing Form
  const [showAddStockForm, setShowAddStockForm] = useState(false);
  const [fieldId, setFieldId] = useState(fields[0]?.id || '');
  const [cropName, setCropName] = useState(fields[0]?.currentCrop || 'Paddy');
  const [variety, setVariety] = useState(fields[0]?.cropVariety || 'CR 1009 Sub 1');
  const [isGrowingCrop, setIsGrowingCrop] = useState(false);
  const [harvestedQty, setHarvestedQty] = useState<number>(2.5);
  const [unit, setUnit] = useState<StockUnit>('tonne');
  const [expectedFutureQty, setExpectedFutureQty] = useState<number>(4.0);
  const [expectedHarvestDate, setExpectedHarvestDate] = useState('2027-01-20');
  const [qualityGrade, setQualityGrade] = useState('Grade A (<13% Moisture)');
  const [expectedPrice, setExpectedPrice] = useState<number>(24000);
  const [photoUrl, setPhotoUrl] = useState('/crops/paddy.jpg');
  const [notes, setNotes] = useState('');
  const [formMsg, setFormMsg] = useState<string | null>(null);

  // Counter-offer modal state
  const [counterBookingId, setCounterBookingId] = useState<string | null>(null);
  const [counterQty, setCounterQty] = useState<number>(0);
  const [counterPrice, setCounterPrice] = useState<number>(0);
  const [counterNote, setCounterNote] = useState('');

  const myFarmer = farmerProfiles.find((f) => f.id === currentUser.id) || farmerProfiles[0];
  const myListings = stockListings.filter((l) => l.farmerId === myFarmer.id);
  const myBookings = preBookings.filter((b) => b.farmerId === myFarmer.id);
  const unreadChats = conversations
    .filter((c) => c.farmerId === myFarmer.id)
    .reduce((s, c) => s + c.unreadForFarmer, 0);

  const filteredBuyers = buyerProfiles.filter((b) => {
    const matchesCat = categoryFilter === 'All' || b.category === categoryFilter;
    const q = searchBuyer.trim().toLowerCase();
    const matchesQuery =
      !q ||
      b.companyName.toLowerCase().includes(q) ||
      b.contactName.toLowerCase().includes(q) ||
      b.district.toLowerCase().includes(q) ||
      b.state.toLowerCase().includes(q) ||
      b.interestedProducts.some((p) => p.toLowerCase().includes(q));
    return matchesCat && matchesQuery;
  });

  const handleFieldChange = (selectedId: string) => {
    setFieldId(selectedId);
    const f = fields.find((x) => x.id === selectedId);
    if (f) {
      setCropName(f.currentCrop);
      setVariety(f.cropVariety);
      setPhotoUrl(getFieldCropImage(f.currentCrop));
    }
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;
    if (file.size > 4 * 1024 * 1024) {
      setFormMsg('Image file must be under 4 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onloadend = () => {
      setPhotoUrl(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleCreateStock = (e: React.FormEvent) => {
    e.preventDefault();
    const selectedField = fields.find((f) => f.id === fieldId);
    const res = addCropListing({
      fieldId: selectedField?.id,
      fieldName: selectedField?.name,
      cropName,
      variety,
      harvestedStockQty: isGrowingCrop ? 0 : harvestedQty,
      unit,
      expectedFutureQty,
      expectedHarvestDate,
      qualityGrade,
      expectedPricePerUnit: expectedPrice > 0 ? expectedPrice : undefined,
      priceUnitLabel: `per ${unit}`,
      photoUrl,
      isGrowingCrop,
      notes
    });

    if (res.ok) {
      setShowAddStockForm(false);
      setFormMsg('Crop listing published to AGRONEX Marketplace.');
      setTimeout(() => setFormMsg(null), 4000);
    } else {
      setFormMsg(res.error || 'Could not add listing.');
    }
  };

  return (
    <div className="min-h-screen bg-[#F3F1E7] text-[#1A3325] pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 space-y-6">
        {/* 1. Module Hero Banner */}
        <ModuleHeroBanner
          moduleNumber={9}
          moduleLabel={`Module 9 • ${ui.modules.farmerMarketplace}`}
          title={ui.marketplace.farmerTitle}
          description={ui.marketplace.farmerDesc}
          imageUrl="/paddy-golden-panicle.jpg"
          imageAlt="Golden paddy harvest ready for market"
        >
          <button
            onClick={() => setIsChatOpen(true)}
            className="px-4 py-2.5 rounded-xl bg-[#244C38] hover:bg-[#397B50] text-white font-bold text-xs inline-flex items-center gap-2 shadow-sm cursor-pointer transition"
          >
            <MessageSquare className="w-4 h-4 text-[#D5A64A]" />
            <span>{ui.chat} {unreadChats > 0 ? `(${unreadChats})` : ''}</span>
          </button>
          <button
            onClick={() => {
              setActiveSubTab('stock');
              setShowAddStockForm(true);
            }}
            className="px-4 py-2.5 rounded-xl bg-white hover:bg-[#E5EDE0] border border-[#C6D6BE] text-[#244C38] font-bold text-xs inline-flex items-center gap-2 shadow-xs cursor-pointer transition"
          >
            <Plus className="w-4 h-4 text-[#397B50]" />
            <span>{ui.marketplace.addCropListing}</span>
          </button>
        </ModuleHeroBanner>

        {formMsg && (
          <div className="p-3.5 rounded-2xl bg-[#E5EDE0] border border-[#397B50] text-xs font-bold text-[#244C38] flex items-center justify-between">
            <span>{formMsg}</span>
            <button onClick={() => setFormMsg(null)} className="cursor-pointer">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* 2. Sub-Navigation Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3 bg-white border border-[#D4DFCD] rounded-2xl p-2 shadow-xs">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              onClick={() => setActiveSubTab('buyers')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-2 ${
                activeSubTab === 'buyers'
                  ? 'bg-[#244C38] text-white shadow-sm'
                  : 'text-[#344A3D] hover:bg-[#E5EDE0]'
              }`}
            >
              <Store className="w-4 h-4" />
              <span>{ui.marketplace.discoverBuyers} ({buyerProfiles.length})</span>
            </button>

            <button
              onClick={() => setActiveSubTab('stock')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-2 ${
                activeSubTab === 'stock'
                  ? 'bg-[#244C38] text-white shadow-sm'
                  : 'text-[#344A3D] hover:bg-[#E5EDE0]'
              }`}
            >
              <Package className="w-4 h-4" />
              <span>{ui.marketplace.liveFarmStock} ({myListings.length})</span>
            </button>

            <button
              onClick={() => setActiveSubTab('bookings')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-2 ${
                activeSubTab === 'bookings'
                  ? 'bg-[#244C38] text-white shadow-sm'
                  : 'text-[#344A3D] hover:bg-[#E5EDE0]'
              }`}
            >
              <Calendar className="w-4 h-4" />
              <span>{ui.marketplace.preBookingRequests} ({myBookings.length})</span>
            </button>
          </div>

          <div className="text-[11px] text-[#59665D] px-2 font-semibold">
            Account: <strong className="text-[#244C38]">{myFarmer.name}</strong> ({myFarmer.district})
          </div>
        </div>

        {/* =========================================================================
            SUB-TAB 1: DISCOVER REGISTERED BUYERS
           ========================================================================= */}
        {activeSubTab === 'buyers' && (
          <div className="space-y-5">
            {/* Search & Category Filters */}
            <div className="bg-white border border-[#D4DFCD] rounded-3xl p-4 sm:p-5 flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between shadow-xs">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-[#68766C] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchBuyer}
                  onChange={(e) => setSearchBuyer(e.target.value)}
                  placeholder="Search buyers by company name, crop (paddy, banana, turmeric), or district..."
                  className="w-full bg-[#F3F1E7] border border-[#C6D6BE] rounded-2xl pl-10 pr-4 py-2.5 text-xs sm:text-sm text-[#1A3325]"
                />
              </div>

              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value as 'All' | BuyerCategory)}
                className="bg-white border border-[#C6D6BE] rounded-2xl px-4 py-2.5 text-xs font-bold text-[#1A3325]"
              >
                <option value="All">All Buyer Categories</option>
                <option value="Wholesaler">Wholesaler</option>
                <option value="Retailer">Retailer</option>
                <option value="Trader">Trader</option>
                <option value="Exporter">Exporter</option>
                <option value="Food Processing Company">Food Processing Company</option>
                <option value="Agri Co-op">Agri Co-op</option>
              </select>
            </div>

            {/* Buyers Grid */}
            {filteredBuyers.length === 0 ? (
              <div className="bg-white border border-[#D4DFCD] rounded-3xl p-10 text-center space-y-2">
                <Store className="w-10 h-10 text-[#8EAD83] mx-auto" />
                <h3 className="text-sm font-black text-[#244C38]">No matching registered buyers found</h3>
                <p className="text-xs text-[#59665D]">
                  Try clearing your search or category filter, or register a buyer account to join the marketplace.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {filteredBuyers.map((buyer) => (
                  <div
                    key={buyer.id}
                    className="bg-white border border-[#D4DFCD] hover:border-[#8EAD83] rounded-3xl p-5 shadow-card flex flex-col justify-between space-y-4 transition"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3.5">
                          <div className="w-14 h-14 rounded-2xl overflow-hidden border border-[#C6D6BE] bg-[#E5EDE0] shrink-0">
                            <img
                              src={buyer.avatarOrLogoUrl}
                              alt={buyer.companyName}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <h3 className="text-base font-black text-[#1A3325]">{buyer.companyName}</h3>
                              {buyer.verified ? (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#E5EDE0] text-[#244C38] border border-[#C6D6BE] text-[10px] font-bold">
                                  <ShieldCheck className="w-3 h-3 text-[#397B50]" />
                                  Verified
                                </span>
                              ) : (
                                <span className="px-2 py-0.5 rounded-full bg-[#F3F1E7] text-[#59665D] border border-[#D4DFCD] text-[10px] font-semibold">
                                  User-Submitted
                                </span>
                              )}
                            </div>
                            <p className="text-xs font-semibold text-[#397B50]">
                              {buyer.category} • Contact: {buyer.contactName}
                            </p>
                            <p className="text-[11px] text-[#59665D] flex items-center gap-1 mt-0.5">
                              <MapPin className="w-3 h-3 text-[#8A6748]" />
                              <span>
                                {buyer.privacy.showBusinessAddress ? buyer.businessAddress : `${buyer.district}, ${buyer.state}`}
                              </span>
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="bg-[#F3F1E7] border border-[#D4DFCD] rounded-2xl p-3.5 space-y-2 text-xs">
                        <div>
                          <span className="text-[10px] font-bold uppercase tracking-wider text-[#59665D] block">
                            Interested Products:
                          </span>
                          <div className="flex flex-wrap gap-1.5 mt-1">
                            {buyer.interestedProducts.map((prod, idx) => (
                              <span
                                key={idx}
                                className="px-2.5 py-0.5 rounded-full bg-white border border-[#C6D6BE] text-[#244C38] font-bold text-[11px]"
                              >
                                {prod}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-2 pt-1.5 border-t border-[#D4DFCD]">
                          <div>
                            <span className="text-[10px] text-[#59665D] block">Required Quantity:</span>
                            <strong className="text-[#1A3325]">{buyer.requiredQuantity}</strong>
                          </div>
                          <div>
                            <span className="text-[10px] text-[#59665D] block">Contact:</span>
                            <strong className="text-[#244C38]">
                              {buyer.privacy.showPhone
                                ? buyer.phone
                                : buyer.privacy.showEmail
                                ? buyer.email
                                : 'Via In-App Chat Only'}
                            </strong>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5 pt-1">
                      <button
                        onClick={() => setSelectedBuyerModal(buyer)}
                        className="flex-1 py-2.5 px-3 rounded-xl bg-[#F3F1E7] hover:bg-[#E5EDE0] border border-[#C6D6BE] text-[#244C38] font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer transition"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>{ui.marketplace.viewProfile}</span>
                      </button>
                      <button
                        onClick={() =>
                          openChatWithPartner({
                            partnerRole: 'buyer',
                            partnerId: buyer.id,
                            cropContext: buyer.interestedProducts[0]
                          })
                        }
                        className="flex-1 py-2.5 px-3 rounded-xl bg-[#244C38] hover:bg-[#397B50] text-white font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer transition"
                      >
                        <MessageSquare className="w-3.5 h-3.5 text-[#D5A64A]" />
                        <span>{ui.marketplace.chatWithBuyer}</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* =========================================================================
            SUB-TAB 2: LIVE FARM STOCK MANAGEMENT + PRIVACY CONTROLS
           ========================================================================= */}
        {activeSubTab === 'stock' && (
          <div className="space-y-6">
            {/* Farmer Privacy Consent Controls */}
            <div className="bg-white border border-[#D4DFCD] rounded-3xl p-5 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-2xl bg-[#E5EDE0] text-[#244C38]">
                  <Lock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-black text-[#244C38]">Buyer Visibility & Privacy Controls</h3>
                  <p className="text-xs text-[#59665D]">
                    Control which farmer profile, contact, and exact field location details registered buyers can view.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-xs">
                <label className="flex items-center gap-1.5 bg-[#F3F1E7] px-3 py-1.5 rounded-xl border border-[#D4DFCD] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={myFarmer.privacy.showPhone}
                    onChange={(e) => updateMyFarmerPrivacy({ showPhone: e.target.checked })}
                  />
                  <span className="font-semibold">Share Phone</span>
                </label>
                <label className="flex items-center gap-1.5 bg-[#F3F1E7] px-3 py-1.5 rounded-xl border border-[#D4DFCD] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={myFarmer.privacy.showEmail}
                    onChange={(e) => updateMyFarmerPrivacy({ showEmail: e.target.checked })}
                  />
                  <span className="font-semibold">Share Email</span>
                </label>
                <label className="flex items-center gap-1.5 bg-[#F3F1E7] px-3 py-1.5 rounded-xl border border-[#D4DFCD] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={myFarmer.privacy.showExactPlotLocation}
                    onChange={(e) => updateMyFarmerPrivacy({ showExactPlotLocation: e.target.checked })}
                  />
                  <span className="font-semibold">Share Exact Plot Location</span>
                </label>
                <label className="flex items-center gap-1.5 bg-[#F3F1E7] px-3 py-1.5 rounded-xl border border-[#D4DFCD] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={myFarmer.privacy.showExperienceAndLand}
                    onChange={(e) => updateMyFarmerPrivacy({ showExperienceAndLand: e.target.checked })}
                  />
                  <span className="font-semibold">Share Land & Experience</span>
                </label>
              </div>
            </div>

            {/* Add Crop Listing Form */}
            {showAddStockForm && (
              <form
                onSubmit={handleCreateStock}
                className="bg-white border-2 border-[#397B50] rounded-3xl p-6 shadow-md space-y-4"
              >
                <div className="flex items-center justify-between border-b border-[#E5EDE0] pb-3">
                  <h3 className="text-base font-black text-[#244C38]">Add New Farm Stock / Future Harvest Listing</h3>
                  <button
                    type="button"
                    onClick={() => setShowAddStockForm(false)}
                    className="text-xs font-bold text-[#59665D] hover:text-[#244C38] cursor-pointer"
                  >
                    Close
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
                  <div>
                    <label className="block font-bold text-[#244C38] mb-1">Select Farm Field</label>
                    <select
                      value={fieldId}
                      onChange={(e) => handleFieldChange(e.target.value)}
                      className="w-full bg-white border border-[#C6D6BE] rounded-xl px-3 py-2 text-[#1A3325]"
                    >
                      {fields.map((f) => (
                        <option key={f.id} value={f.id}>
                          {f.name} ({f.currentCrop} • {f.areaAcres} Ac)
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold text-[#244C38] mb-1">Crop Name</label>
                    <input
                      type="text"
                      required
                      value={cropName}
                      onChange={(e) => setCropName(e.target.value)}
                      className="w-full bg-white border border-[#C6D6BE] rounded-xl px-3 py-2 text-[#1A3325]"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-[#244C38] mb-1">Variety</label>
                    <input
                      type="text"
                      required
                      value={variety}
                      onChange={(e) => setVariety(e.target.value)}
                      className="w-full bg-white border border-[#C6D6BE] rounded-xl px-3 py-2 text-[#1A3325]"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-[#244C38] mb-1">Stock Stage</label>
                    <select
                      value={isGrowingCrop ? 'growing' : 'harvested'}
                      onChange={(e) => setIsGrowingCrop(e.target.value === 'growing')}
                      className="w-full bg-white border border-[#C6D6BE] rounded-xl px-3 py-2 text-[#1A3325]"
                    >
                      <option value="harvested">Harvested — Available Now</option>
                      <option value="growing">Growing Crop — Future Harvest Only</option>
                    </select>
                  </div>

                  {!isGrowingCrop && (
                    <div>
                      <label className="block font-bold text-[#244C38] mb-1">Harvested Stock Quantity</label>
                      <input
                        type="number"
                        step="0.1"
                        min="0"
                        required
                        value={harvestedQty}
                        onChange={(e) => setHarvestedQty(parseFloat(e.target.value) || 0)}
                        className="w-full bg-white border border-[#C6D6BE] rounded-xl px-3 py-2 text-[#1A3325]"
                      />
                    </div>
                  )}

                  <div>
                    <label className="block font-bold text-[#244C38] mb-1">Unit</label>
                    <select
                      value={unit}
                      onChange={(e) => setUnit(e.target.value as StockUnit)}
                      className="w-full bg-white border border-[#C6D6BE] rounded-xl px-3 py-2 text-[#1A3325]"
                    >
                      <option value="kg">Kilograms (kg)</option>
                      <option value="quintal">Quintals (100 kg)</option>
                      <option value="tonne">Tonnes (1000 kg)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold text-[#244C38] mb-1">Expected Future Harvest Qty</label>
                    <input
                      type="number"
                      step="0.1"
                      min="0"
                      value={expectedFutureQty}
                      onChange={(e) => setExpectedFutureQty(parseFloat(e.target.value) || 0)}
                      className="w-full bg-white border border-[#C6D6BE] rounded-xl px-3 py-2 text-[#1A3325]"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-[#244C38] mb-1">Expected Harvest Date</label>
                    <input
                      type="date"
                      value={expectedHarvestDate}
                      onChange={(e) => setExpectedHarvestDate(e.target.value)}
                      className="w-full bg-white border border-[#C6D6BE] rounded-xl px-3 py-2 text-[#1A3325]"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-[#244C38] mb-1">Quality / Grade</label>
                    <input
                      type="text"
                      value={qualityGrade}
                      onChange={(e) => setQualityGrade(e.target.value)}
                      className="w-full bg-white border border-[#C6D6BE] rounded-xl px-3 py-2 text-[#1A3325]"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-[#244C38] mb-1">Expected Price (₹ per {unit})</label>
                    <input
                      type="number"
                      min="0"
                      value={expectedPrice}
                      onChange={(e) => setExpectedPrice(parseFloat(e.target.value) || 0)}
                      className="w-full bg-white border border-[#C6D6BE] rounded-xl px-3 py-2 text-[#1A3325]"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-[#244C38] mb-1">Upload Crop / Stock Photo</label>
                    <label className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#F3F1E7] border border-[#C6D6BE] cursor-pointer hover:bg-[#E5EDE0]">
                      <Upload className="w-4 h-4 text-[#397B50]" />
                      <span className="font-semibold text-[#244C38]">Choose Photo</span>
                      <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
                    </label>
                  </div>

                  <div className="sm:col-span-2 lg:col-span-1">
                    <label className="block font-bold text-[#244C38] mb-1">Notes</label>
                    <input
                      type="text"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Moisture, storage, pickup details..."
                      className="w-full bg-white border border-[#C6D6BE] rounded-xl px-3 py-2 text-[#1A3325]"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowAddStockForm(false)}
                    className="px-4 py-2 rounded-xl bg-[#F3F1E7] text-[#344A3D] text-xs font-bold cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-[#244C38] hover:bg-[#397B50] text-white text-xs font-bold cursor-pointer"
                  >
                    Publish Crop Listing
                  </button>
                </div>
              </form>
            )}

            {/* Listings List */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {myListings.map((item) => {
                const totalPool = item.isGrowingCrop ? item.expectedFutureQty : item.harvestedStockQty;
                const remaining = Math.max(0, totalPool - item.reservedQty);
                return (
                  <div
                    key={item.id}
                    className="bg-white border border-[#D4DFCD] rounded-3xl p-5 shadow-card space-y-4"
                  >
                    <div className="flex items-start gap-4">
                      <img
                        src={item.photoUrl}
                        alt={item.cropName}
                        className="w-20 h-20 rounded-2xl object-cover border border-[#C6D6BE] shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <h4 className="text-base font-black text-[#1A3325] truncate">
                            {item.cropName} ({item.variety})
                          </h4>
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
                              item.status === 'Available Now'
                                ? 'bg-[#E5EDE0] text-[#244C38]'
                                : item.status === 'Growing – Future Harvest'
                                ? 'bg-[#FFF8E7] text-[#8A6748] border border-[#D5A64A]/40'
                                : 'bg-[#F3F1E7] text-[#59665D]'
                            }`}
                          >
                            {item.status}
                          </span>
                        </div>
                        <p className="text-xs text-[#59665D] mt-0.5">
                          {item.fieldName || 'Farm Plot'} • {item.qualityGrade}
                        </p>
                        {item.expectedPricePerUnit && (
                          <p className="text-xs font-black text-[#397B50] mt-1">
                            ₹{item.expectedPricePerUnit.toLocaleString('en-IN')} {item.priceUnitLabel}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2 bg-[#F3F1E7] p-3 rounded-2xl border border-[#D4DFCD] text-xs text-center">
                      <div>
                        <span className="text-[10px] text-[#59665D] block">
                          {item.isGrowingCrop ? 'Est. Future' : 'Harvested'}
                        </span>
                        <strong className="text-[#1A3325]">
                          {totalPool} {item.unit}
                        </strong>
                      </div>
                      <div>
                        <span className="text-[10px] text-[#59665D] block">Reserved</span>
                        <strong className="text-[#8A6748]">
                          {item.reservedQty} {item.unit}
                        </strong>
                      </div>
                      <div>
                        <span className="text-[10px] text-[#59665D] block">Remaining</span>
                        <strong className="text-[#244C38]">
                          {remaining} {item.unit}
                        </strong>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => {
                            const nextVal = window.prompt(
                              `Update ${item.isGrowingCrop ? 'expected future' : 'harvested'} quantity (${item.unit}):`,
                              String(totalPool)
                            );
                            if (nextVal !== null && !Number.isNaN(parseFloat(nextVal))) {
                              updateCropListing(
                                item.id,
                                item.isGrowingCrop
                                  ? { expectedFutureQty: Math.max(0, parseFloat(nextVal)) }
                                  : { harvestedStockQty: Math.max(0, parseFloat(nextVal)) }
                              );
                            }
                          }}
                          className="px-3 py-1.5 rounded-xl bg-[#F3F1E7] hover:bg-[#E5EDE0] border border-[#C6D6BE] text-[#244C38] font-bold flex items-center gap-1 cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          <span>Update Qty</span>
                        </button>

                        <button
                          onClick={() => updateCropListing(item.id, { status: 'Sold' as StockStatus })}
                          className="px-3 py-1.5 rounded-xl bg-[#E5EDE0] hover:bg-[#d7e5cf] text-[#244C38] font-bold cursor-pointer"
                        >
                          Mark Sold
                        </button>

                        <button
                          onClick={() =>
                            updateCropListing(item.id, {
                              status: item.status === 'Unavailable' ? 'Available Now' : 'Unavailable'
                            })
                          }
                          className="px-3 py-1.5 rounded-xl bg-[#F3F1E7] text-[#59665D] font-bold flex items-center gap-1 cursor-pointer"
                        >
                          <PauseCircle className="w-3.5 h-3.5" />
                          <span>{item.status === 'Unavailable' ? 'Resume' : 'Pause'}</span>
                        </button>
                      </div>

                      <button
                        onClick={() => deleteCropListing(item.id)}
                        className="p-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-[#B42318] cursor-pointer"
                        title="Remove listing"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* =========================================================================
            SUB-TAB 3: INCOMING PRE-BOOKING REQUESTS
           ========================================================================= */}
        {activeSubTab === 'bookings' && (
          <div className="space-y-4">
            {myBookings.length === 0 ? (
              <div className="bg-white border border-[#D4DFCD] rounded-3xl p-10 text-center space-y-2">
                <Calendar className="w-10 h-10 text-[#8EAD83] mx-auto" />
                <h3 className="text-sm font-black text-[#244C38]">No Pre-Booking Requests Yet</h3>
                <p className="text-xs text-[#59665D]">
                  When buyers submit pre-booking requests for your harvested or growing crops, they will appear here for your confirmation.
                </p>
              </div>
            ) : (
              myBookings.map((bk) => (
                <div
                  key={bk.id}
                  className="bg-white border border-[#D4DFCD] rounded-3xl p-5 shadow-card space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E5EDE0] pb-3">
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
                        Buyer: <strong>{bk.buyerCompany}</strong> ({bk.buyerName}) • Delivery: {bk.deliveryLocation}
                      </p>
                    </div>

                    <div className="text-xs text-right">
                      <span className="text-[#59665D] block">Offered Price:</span>
                      <strong className="text-[#244C38]">
                        {bk.offeredPricePerUnit ? `₹${bk.offeredPricePerUnit.toLocaleString('en-IN')}/${bk.unit}` : bk.negotiationPreference}
                      </strong>
                    </div>
                  </div>

                  {bk.additionalRequirements && (
                    <p className="text-xs text-[#344A3D] bg-[#F3F1E7] p-3 rounded-xl border border-[#D4DFCD]">
                      <strong>Buyer Requirements:</strong> {bk.additionalRequirements}
                    </p>
                  )}

                  {/* Status History */}
                  <div className="space-y-1 text-[11px] text-[#59665D]">
                    {bk.statusHistory.map((st, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <span className="font-bold text-[#244C38]">{st.status}:</span>
                        <span>{st.note}</span>
                        <span className="ml-auto text-[10px] opacity-75">{st.timestamp}</span>
                      </div>
                    ))}
                  </div>

                  {/* Farmer Action Buttons */}
                  {(bk.status === 'Awaiting Farmer Confirmation' || bk.status === 'Negotiation') && (
                    <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#E5EDE0]">
                      <button
                        onClick={() => respondToPreBooking(bk.id, 'accept')}
                        className="px-4 py-2 rounded-xl bg-[#244C38] hover:bg-[#397B50] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#D5A64A]" />
                        <span>Accept & Confirm Reservation</span>
                      </button>

                      <button
                        onClick={() => {
                          setCounterBookingId(bk.id);
                          setCounterQty(bk.requestedQty);
                          setCounterPrice(bk.offeredPricePerUnit || 24000);
                          setCounterNote('');
                        }}
                        className="px-4 py-2 rounded-xl bg-[#FFF8E7] hover:bg-[#faecc8] border border-[#D5A64A] text-[#5C4115] text-xs font-bold cursor-pointer"
                      >
                        Propose Counter Qty / Price
                      </button>

                      <button
                        onClick={() => respondToPreBooking(bk.id, 'reject')}
                        className="px-4 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-[#B42318] text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                      >
                        <XCircle className="w-4 h-4" />
                        <span>Reject</span>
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
          MODAL: DETAILED BUYER PROFILE
         ========================================================================= */}
      {selectedBuyerModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A3325]/60 backdrop-blur-sm">
          <div className="bg-white border border-[#C6D6BE] rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-7 space-y-5 shadow-2xl relative">
            <button
              onClick={() => setSelectedBuyerModal(null)}
              className="absolute top-5 right-5 p-1.5 rounded-xl bg-[#F3F1E7] text-[#244C38] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-4">
              <img
                src={selectedBuyerModal.avatarOrLogoUrl}
                alt={selectedBuyerModal.companyName}
                className="w-16 h-16 rounded-2xl object-cover border border-[#C6D6BE]"
              />
              <div>
                <h3 className="text-xl font-black text-[#244C38]">{selectedBuyerModal.companyName}</h3>
                <p className="text-xs font-bold text-[#397B50]">
                  {selectedBuyerModal.category} • Contact: {selectedBuyerModal.contactName}
                </p>
                <p className="text-xs text-[#59665D]">
                  {selectedBuyerModal.privacy.showBusinessAddress
                    ? selectedBuyerModal.businessAddress
                    : `${selectedBuyerModal.district}, ${selectedBuyerModal.state}`}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-[#F3F1E7] p-4 rounded-2xl border border-[#D4DFCD]">
              <div>
                <span className="text-[#59665D] block">Required Quantity:</span>
                <strong className="text-[#1A3325]">{selectedBuyerModal.requiredQuantity}</strong>
              </div>
              <div>
                <span className="text-[#59665D] block">Preferred Quality:</span>
                <strong className="text-[#1A3325]">{selectedBuyerModal.preferredQuality}</strong>
              </div>
              <div>
                <span className="text-[#59665D] block">Expected Purchasing Period:</span>
                <strong className="text-[#1A3325]">{selectedBuyerModal.expectedPurchasingPeriod}</strong>
              </div>
              <div>
                <span className="text-[#59665D] block">Verification Status:</span>
                <strong className="text-[#244C38]">{selectedBuyerModal.verificationLabel}</strong>
              </div>
            </div>

            <div className="space-y-1.5 text-xs">
              <strong className="text-[#244C38] uppercase tracking-wider text-[11px] block">
                Contact Information (Privacy-Controlled):
              </strong>
              <div className="flex flex-wrap gap-3 text-[#344A3D]">
                <span className="flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-[#397B50]" />
                  {selectedBuyerModal.privacy.showPhone ? selectedBuyerModal.phone : 'Hidden by buyer privacy'}
                </span>
                <span className="flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-[#397B50]" />
                  {selectedBuyerModal.privacy.showEmail ? selectedBuyerModal.email : 'Hidden by buyer privacy'}
                </span>
              </div>
            </div>

            <div className="space-y-1.5 text-xs">
              <strong className="text-[#244C38] uppercase tracking-wider text-[11px] block">
                Previous Marketplace Activity:
              </strong>
              <ul className="list-disc pl-5 space-y-1 text-[#344A3D]">
                {selectedBuyerModal.previousActivity.map((act, i) => (
                  <li key={i}>{act}</li>
                ))}
              </ul>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-[#E5EDE0]">
              <button
                onClick={() => setSelectedBuyerModal(null)}
                className="px-4 py-2 rounded-xl bg-[#F3F1E7] text-[#344A3D] text-xs font-bold cursor-pointer"
              >
                Close
              </button>
              <button
                onClick={() => {
                  const b = selectedBuyerModal;
                  setSelectedBuyerModal(null);
                  openChatWithPartner({
                    partnerRole: 'buyer',
                    partnerId: b.id,
                    cropContext: b.interestedProducts[0]
                  });
                }}
                className="px-5 py-2 rounded-xl bg-[#244C38] hover:bg-[#397B50] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <MessageSquare className="w-4 h-4 text-[#D5A64A]" />
                <span>Chat with Buyer</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          MODAL: COUNTER OFFER (NEGOTIATION)
         ========================================================================= */}
      {counterBookingId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A3325]/60 backdrop-blur-sm">
          <div className="bg-white border border-[#C6D6BE] rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <h3 className="text-base font-black text-[#244C38]">Propose Counter Quantity or Price</h3>
            <div className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-[#244C38] mb-1">Proposed Quantity</label>
                <input
                  type="number"
                  step="0.1"
                  value={counterQty}
                  onChange={(e) => setCounterQty(parseFloat(e.target.value) || 0)}
                  className="w-full bg-white border border-[#C6D6BE] rounded-xl px-3 py-2 text-[#1A3325]"
                />
              </div>
              <div>
                <label className="block font-bold text-[#244C38] mb-1">Proposed Price (₹)</label>
                <input
                  type="number"
                  value={counterPrice}
                  onChange={(e) => setCounterPrice(parseFloat(e.target.value) || 0)}
                  className="w-full bg-white border border-[#C6D6BE] rounded-xl px-3 py-2 text-[#1A3325]"
                />
              </div>
              <div>
                <label className="block font-bold text-[#244C38] mb-1">Note to Buyer</label>
                <input
                  type="text"
                  value={counterNote}
                  onChange={(e) => setCounterNote(e.target.value)}
                  placeholder="e.g. Can supply 3.5 tonnes at farm-gate price..."
                  className="w-full bg-white border border-[#C6D6BE] rounded-xl px-3 py-2 text-[#1A3325]"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setCounterBookingId(null)}
                className="px-4 py-2 rounded-xl bg-[#F3F1E7] text-[#344A3D] text-xs font-bold cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  respondToPreBooking(counterBookingId, 'counter', {
                    counterQty,
                    counterPrice,
                    note: counterNote
                  });
                  setCounterBookingId(null);
                }}
                className="px-4 py-2 rounded-xl bg-[#244C38] text-white text-xs font-bold cursor-pointer"
              >
                Send Counter-Offer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
