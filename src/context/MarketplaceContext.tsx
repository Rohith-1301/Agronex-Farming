import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { Language } from '../types';
import {
  AccountRole,
  BuyerCategory,
  BuyerMarketplaceProfile,
  CropStockListing,
  FarmerMarketplaceProfile,
  FarmerPrivacySettings,
  MarketplaceAuthUser,
  MarketplaceChatMessage,
  MarketplaceConversation,
  MarketplaceNotification,
  PreBookingRequest,
  PreBookingStatus,
  StockStatus,
  StockUnit
} from '../types/marketplace';
import { useFarmer } from './FarmerContext';

const STORAGE_KEY = 'agronex_marketplace_v1';

interface RegisterAccountInput {
  name: string;
  role: AccountRole;
  phone: string;
  email: string;
  district: string;
  state: string;
  companyName?: string;
  buyerCategory?: BuyerCategory;
  interestedProducts?: string[];
  requiredQuantity?: string;
}

interface NewListingInput {
  fieldId?: string;
  fieldName?: string;
  cropName: string;
  variety: string;
  harvestedStockQty: number;
  unit: StockUnit;
  expectedFutureQty: number;
  expectedHarvestDate: string;
  qualityGrade: string;
  expectedPricePerUnit?: number;
  priceUnitLabel: string;
  photoUrl: string;
  isGrowingCrop: boolean;
  notes?: string;
}

interface NewPreBookingInput {
  listingId: string;
  requestedQty: number;
  offeredPricePerUnit?: number;
  negotiationPreference: 'Fixed Price' | 'Open to Negotiation' | 'Market Rate at Harvest';
  deliveryLocation: string;
  additionalRequirements: string;
  buyerContact: string;
}

interface MarketplaceContextType {
  currentUser: MarketplaceAuthUser;
  registerOrLogin: (input: RegisterAccountInput) => void;
  switchDemoRole: (role: AccountRole) => void;
  logoutMarketplace: () => void;

  farmerProfiles: FarmerMarketplaceProfile[];
  buyerProfiles: BuyerMarketplaceProfile[];
  updateMyFarmerPrivacy: (privacy: Partial<FarmerPrivacySettings>) => void;
  updateMyBuyerProfile: (updates: Partial<BuyerMarketplaceProfile>) => void;

  stockListings: CropStockListing[];
  addCropListing: (input: NewListingInput) => { ok: boolean; error?: string };
  updateCropListing: (
    listingId: string,
    updates: Partial<Pick<CropStockListing, 'harvestedStockQty' | 'expectedFutureQty' | 'expectedPricePerUnit' | 'status' | 'qualityGrade' | 'expectedHarvestDate'>>
  ) => { ok: boolean; error?: string };
  deleteCropListing: (listingId: string) => { ok: boolean; error?: string };

  preBookings: PreBookingRequest[];
  submitPreBooking: (input: NewPreBookingInput) => { ok: boolean; bookingId?: string; error?: string };
  respondToPreBooking: (
    bookingId: string,
    action: 'accept' | 'reject' | 'counter' | 'confirm' | 'complete' | 'cancel',
    options?: { counterQty?: number; counterPrice?: number; note?: string }
  ) => { ok: boolean; error?: string };

  conversations: MarketplaceConversation[];
  messages: MarketplaceChatMessage[];
  activeConversationId: string | null;
  setActiveConversationId: (id: string | null) => void;
  isChatOpen: boolean;
  setIsChatOpen: (open: boolean) => void;
  openChatWithPartner: (params: {
    partnerRole: AccountRole;
    partnerId: string;
    listingId?: string;
    cropContext?: string;
  }) => void;
  sendChatMessage: (params: {
    conversationId: string;
    type: 'text' | 'voice' | 'image';
    text?: string;
    voiceDataUrl?: string;
    voiceDurationSec?: number;
    imageDataUrl?: string;
    imageCaption?: string;
    lang: Language;
  }) => void;
  markConversationRead: (conversationId: string) => void;

  marketplaceNotifications: MarketplaceNotification[];
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
}

const seedBuyers: BuyerMarketplaceProfile[] = [
  {
    id: 'buyer-cauvery-mills',
    userId: 'user-buyer-01',
    companyName: 'Cauvery Delta Rice & Agro Mills',
    contactName: 'S. Natarajan',
    category: 'Food Processing Company',
    avatarOrLogoUrl: '/crops/paddy.jpg',
    businessAddress: 'Plot 18, SIPCOT Industrial Estate, Thanjavur',
    district: 'Thanjavur',
    state: 'Tamil Nadu',
    interestedProducts: ['Paddy (CR 1009, Ponni)', 'Groundnut'],
    requiredQuantity: '20 – 50 Tonnes / month',
    preferredQuality: 'Grade A (<13% moisture, clean grain)',
    expectedPurchasingPeriod: 'Immediate & Samba Harvest (Jan–Mar)',
    phone: '+91 94431 44120',
    email: 'procurement@cauverymills.in',
    verified: true,
    verificationLabel: 'Verified Business',
    previousActivity: [
      'Procured 18 Tonnes CR 1009 Paddy in Thanjavur (Oct 2026)',
      'Direct farm-gate pickup with digital weighbridge receipt'
    ],
    privacy: { showPhone: true, showEmail: true, showBusinessAddress: true },
    createdAt: '2026-10-12'
  },
  {
    id: 'buyer-kovai-exports',
    userId: 'user-buyer-02',
    companyName: 'Kovai Fresh Banana & Coconut Exports',
    contactName: 'Anitha Krishnan',
    category: 'Exporter',
    avatarOrLogoUrl: '/crops/banana.jpg',
    businessAddress: '42 Pollachi Main Road, Coimbatore',
    district: 'Coimbatore',
    state: 'Tamil Nadu',
    interestedProducts: ['Banana (Grand Naine)', 'Coconut'],
    requiredQuantity: '10 – 25 Tonnes / week',
    preferredQuality: 'Export Grade Uniform Bunch / Matured Nuts',
    expectedPurchasingPeriod: 'Year-round Weekly Contracts',
    phone: '+91 98422 77810',
    email: 'sourcing@kovaifresh.in',
    verified: true,
    verificationLabel: 'Verified Business',
    previousActivity: [
      'Completed 14 pre-booked banana farm contracts across Erode & Thanjavur',
      'Cold-chain dispatch within 24 hours of harvest'
    ],
    privacy: { showPhone: false, showEmail: true, showBusinessAddress: true },
    createdAt: '2026-10-18'
  },
  {
    id: 'buyer-erode-spices',
    userId: 'user-buyer-03',
    companyName: 'Erode Golden Turmeric Traders',
    contactName: 'M. Senthilvel',
    category: 'Wholesaler',
    avatarOrLogoUrl: '/crops/turmeric.jpg',
    businessAddress: 'Turmeric Market Yard, Erode',
    district: 'Erode',
    state: 'Tamil Nadu',
    interestedProducts: ['Turmeric', 'Maize', 'Groundnut'],
    requiredQuantity: '5 – 15 Tonnes / batch',
    preferredQuality: 'High Curcumin (>3.5%), Sun-cured Fingers',
    expectedPurchasingPeriod: 'Feb – May Harvest Window',
    phone: '+91 94430 91234',
    email: 'trades@erodeturmeric.in',
    verified: true,
    verificationLabel: 'Verified Business',
    previousActivity: [
      'Purchased 9.5 Tonnes Erode Turmeric (Sep 2026)',
      'Direct bank settlement within 48 hours'
    ],
    privacy: { showPhone: true, showEmail: true, showBusinessAddress: true },
    createdAt: '2026-11-02'
  },
  {
    id: 'buyer-madurai-coop',
    userId: 'user-buyer-04',
    companyName: 'Madurai FPO & Oilseed Co-op',
    contactName: 'K. Muruganandam',
    category: 'Agri Co-op',
    avatarOrLogoUrl: '/crops/groundnut.jpg',
    businessAddress: 'Mattuthavani Agri Terminal, Madurai',
    district: 'Madurai',
    state: 'Tamil Nadu',
    interestedProducts: ['Groundnut', 'Cotton', 'Sugarcane'],
    requiredQuantity: '8 – 30 Tonnes / season',
    preferredQuality: 'Dry Bold Pods / Clean Lint',
    expectedPurchasingPeriod: 'Immediate & Upcoming Quarter',
    phone: '+91 97894 55102',
    email: 'coop@maduraifpo.org',
    verified: false,
    verificationLabel: 'User-Submitted',
    previousActivity: ['New registered FPO buyer onboarding delta & central TN farmers'],
    privacy: { showPhone: false, showEmail: true, showBusinessAddress: true },
    createdAt: '2026-11-20'
  }
];

const seedExtraFarmers: FarmerMarketplaceProfile[] = [
  {
    id: 'farmer-lakshmi-02',
    userId: 'user-farmer-02',
    name: 'Lakshmi Narayanan',
    avatarUrl: '/crops/banana.jpg',
    village: 'Papanasam',
    district: 'Thanjavur',
    state: 'Tamil Nadu',
    phone: '+91 94435 11902',
    email: 'lakshmi.farm@agronex.in',
    farmingExperienceYears: 12,
    totalCultivatedAcres: 4.0,
    farmingType: 'Organic (Verified)',
    organicVerified: true,
    verifiedFarmer: true,
    verificationSource: 'Verified Kisan ID',
    cropsCultivated: ['Paddy', 'Banana'],
    fields: [
      {
        fieldId: 'f-lak-1',
        fieldName: 'Canal East Plot',
        fieldNumber: 1,
        areaAcres: 2.5,
        soilType: 'Alluvial',
        currentCrop: 'Paddy',
        cropVariety: 'Improved White Ponni',
        sowingDate: '2026-08-15',
        growthStage: 'Maturity & Harvesting',
        expectedHarvestDate: '2026-12-10',
        exactLocation: 'Papanasam North Canal'
      },
      {
        fieldId: 'f-lak-2',
        fieldName: 'Orchard Block',
        fieldNumber: 2,
        areaAcres: 1.5,
        soilType: 'Clay Loam',
        currentCrop: 'Banana',
        cropVariety: 'Grand Naine (G-9)',
        sowingDate: '2026-04-20',
        growthStage: 'Grain Filling / Pod Formation',
        expectedHarvestDate: '2027-01-20',
        exactLocation: 'Papanasam Main Road'
      }
    ],
    privacy: {
      showPhone: false,
      showEmail: true,
      showExactPlotLocation: false,
      showExperienceAndLand: true
    },
    createdAt: '2026-11-05'
  },
  {
    id: 'farmer-velu-03',
    userId: 'user-farmer-03',
    name: 'Velusamy Gounder',
    avatarUrl: '/crops/turmeric.jpg',
    village: 'Gobichettipalayam',
    district: 'Erode',
    state: 'Tamil Nadu',
    phone: '+91 98427 33219',
    email: 'velusamy.erode@agronex.in',
    farmingExperienceYears: 22,
    totalCultivatedAcres: 6.5,
    farmingType: 'Conventional',
    organicVerified: false,
    verifiedFarmer: true,
    verificationSource: 'Verified Kisan ID',
    cropsCultivated: ['Turmeric', 'Sugarcane', 'Coconut'],
    fields: [
      {
        fieldId: 'f-vel-1',
        fieldName: 'Red Loam Turmeric Block',
        fieldNumber: 1,
        areaAcres: 3.0,
        soilType: 'Red Loam',
        currentCrop: 'Turmeric',
        cropVariety: 'Erode Local (BSR-2)',
        sowingDate: '2026-06-05',
        growthStage: 'Vegetative Growth',
        expectedHarvestDate: '2027-01-28',
        exactLocation: 'Gobi Lower Bhavani Ayacut'
      }
    ],
    privacy: {
      showPhone: true,
      showEmail: true,
      showExactPlotLocation: true,
      showExperienceAndLand: true
    },
    createdAt: '2026-11-10'
  }
];

const seedStockListings: CropStockListing[] = [
  {
    id: 'stk-ramesh-paddy-harvested',
    farmerId: 'farmer-ramesh-01',
    farmerName: 'Ramesh Kumar',
    fieldId: 'field-1',
    fieldName: 'Field 1 (Samba Plot)',
    cropName: 'Paddy',
    variety: 'CR 1009 Sub 1',
    harvestedStockQty: 4.5,
    reservedQty: 0,
    unit: 'tonne',
    expectedFutureQty: 4.8,
    expectedHarvestDate: '2027-01-18',
    qualityGrade: 'Grade A (12.5% Moisture, Cleaned)',
    expectedPricePerUnit: 23500,
    priceUnitLabel: 'per tonne',
    photoUrl: '/crops/paddy.jpg',
    status: 'Available Now',
    isGrowingCrop: false,
    organicVerified: false,
    farmingType: 'Conventional',
    district: 'Thanjavur',
    state: 'Tamil Nadu',
    notes: 'Harvested dry samba paddy stored in moisture-safe bags; growing batch also coming in Jan.',
    createdAt: '2026-11-28',
    updatedAt: '2026-12-03'
  },
  {
    id: 'stk-ramesh-banana-growing',
    farmerId: 'farmer-ramesh-01',
    farmerName: 'Ramesh Kumar',
    fieldId: 'field-3',
    fieldName: 'Field 3',
    cropName: 'Banana',
    variety: 'Grand Naine (G-9)',
    harvestedStockQty: 0,
    reservedQty: 0,
    unit: 'tonne',
    expectedFutureQty: 12,
    expectedHarvestDate: '2027-03-25',
    qualityGrade: 'Export Grade (Drip Irrigated)',
    expectedPricePerUnit: 18500,
    priceUnitLabel: 'per tonne',
    photoUrl: '/crops/banana.jpg',
    status: 'Growing – Future Harvest',
    isGrowingCrop: true,
    organicVerified: false,
    farmingType: 'Conventional',
    district: 'Thanjavur',
    state: 'Tamil Nadu',
    notes: 'Currently in vegetative/bunch development stage. Open for harvest pre-booking.',
    createdAt: '2026-11-29',
    updatedAt: '2026-12-03'
  },
  {
    id: 'stk-ramesh-groundnut-growing',
    farmerId: 'farmer-ramesh-01',
    farmerName: 'Ramesh Kumar',
    fieldId: 'field-2',
    fieldName: 'Field 2',
    cropName: 'Groundnut',
    variety: 'Kadiri 6 Bold',
    harvestedStockQty: 1.2,
    reservedQty: 0,
    unit: 'tonne',
    expectedFutureQty: 2.6,
    expectedHarvestDate: '2027-02-05',
    qualityGrade: 'Bold Kernel Grade A',
    expectedPricePerUnit: 64000,
    priceUnitLabel: 'per tonne',
    photoUrl: '/crops/groundnut.jpg',
    status: 'Available Now',
    isGrowingCrop: false,
    organicVerified: false,
    farmingType: 'Conventional',
    district: 'Thanjavur',
    state: 'Tamil Nadu',
    notes: '1.2 tonnes sun-dried pods ready now; 2.6 tonnes growing in Field 2.',
    createdAt: '2026-11-30',
    updatedAt: '2026-12-03'
  },
  {
    id: 'stk-lakshmi-paddy',
    farmerId: 'farmer-lakshmi-02',
    farmerName: 'Lakshmi Narayanan',
    fieldId: 'f-lak-1',
    fieldName: 'Canal East Plot',
    cropName: 'Paddy',
    variety: 'Improved White Ponni',
    harvestedStockQty: 6.0,
    reservedQty: 1.0,
    unit: 'tonne',
    expectedFutureQty: 3.5,
    expectedHarvestDate: '2026-12-22',
    qualityGrade: 'Organic Certified Grade A',
    expectedPricePerUnit: 27000,
    priceUnitLabel: 'per tonne',
    photoUrl: '/paddy-golden-panicle.jpg',
    status: 'Partially Reserved',
    isGrowingCrop: false,
    organicVerified: true,
    farmingType: 'Organic (Verified)',
    district: 'Thanjavur',
    state: 'Tamil Nadu',
    notes: '5.0 tonnes remaining from 6.0 tonnes harvested organic Ponni paddy.',
    createdAt: '2026-11-26',
    updatedAt: '2026-12-02'
  },
  {
    id: 'stk-velu-turmeric',
    farmerId: 'farmer-velu-03',
    farmerName: 'Velusamy Gounder',
    fieldId: 'f-vel-1',
    fieldName: 'Red Loam Turmeric Block',
    cropName: 'Turmeric',
    variety: 'Erode Local (BSR-2)',
    harvestedStockQty: 0,
    reservedQty: 0,
    unit: 'tonne',
    expectedFutureQty: 4.5,
    expectedHarvestDate: '2027-01-28',
    qualityGrade: 'Expected >3.8% Curcumin',
    expectedPricePerUnit: 112000,
    priceUnitLabel: 'per tonne',
    photoUrl: '/crops/turmeric.jpg',
    status: 'Growing – Future Harvest',
    isGrowingCrop: true,
    organicVerified: false,
    farmingType: 'Conventional',
    district: 'Erode',
    state: 'Tamil Nadu',
    notes: 'Standing crop in rhizome bulking stage; taking pre-booking enquiries.',
    createdAt: '2026-11-25',
    updatedAt: '2026-12-01'
  }
];

const MarketplaceContext = createContext<MarketplaceContextType | undefined>(undefined);

export function MarketplaceProvider({ children }: { children: React.ReactNode }) {
  const { profile: farmerCtxProfile, fields: farmerCtxFields, addNotification } = useFarmer();

  const loadPersisted = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch {
      // ignore corrupt storage
    }
    return null;
  };

  const persisted = loadPersisted();

  const [currentUser, setCurrentUser] = useState<MarketplaceAuthUser>(
    persisted?.currentUser || {
      id: farmerCtxProfile.id,
      name: farmerCtxProfile.name,
      role: 'farmer',
      district: farmerCtxProfile.district,
      state: farmerCtxProfile.state,
      phone: farmerCtxProfile.phone,
      email: farmerCtxProfile.email,
      isLoggedIn: true
    }
  );

  const [extraFarmers, setExtraFarmers] = useState<FarmerMarketplaceProfile[]>(
    persisted?.extraFarmers || seedExtraFarmers
  );

  const [myFarmerPrivacy, setMyFarmerPrivacy] = useState<FarmerPrivacySettings>(
    persisted?.myFarmerPrivacy || {
      showPhone: true,
      showEmail: true,
      showExactPlotLocation: false,
      showExperienceAndLand: true
    }
  );

  const [buyerProfiles, setBuyerProfiles] = useState<BuyerMarketplaceProfile[]>(
    persisted?.buyerProfiles || seedBuyers
  );

  const [stockListings, setStockListings] = useState<CropStockListing[]>(
    persisted?.stockListings || seedStockListings
  );

  const [preBookings, setPreBookings] = useState<PreBookingRequest[]>(
    persisted?.preBookings || []
  );

  const [conversations, setConversations] = useState<MarketplaceConversation[]>(
    persisted?.conversations || []
  );

  const [messages, setMessages] = useState<MarketplaceChatMessage[]>(
    persisted?.messages || []
  );

  const [marketplaceNotifications, setMarketplaceNotifications] = useState<MarketplaceNotification[]>(
    persisted?.marketplaceNotifications || []
  );

  const [activeConversationId, setActiveConversationId] = useState<string | null>(null);
  const [isChatOpen, setIsChatOpen] = useState(false);

  // Build live farmer profile from FarmerContext + registered farmers
  const myFarmerProfile: FarmerMarketplaceProfile = {
    id: farmerCtxProfile.id,
    userId: currentUser.role === 'farmer' ? currentUser.id : farmerCtxProfile.id,
    name: farmerCtxProfile.name,
    tamilName: farmerCtxProfile.tamilName,
    avatarUrl: farmerCtxProfile.avatarUrl,
    village: farmerCtxProfile.village,
    district: farmerCtxProfile.district,
    state: farmerCtxProfile.state,
    phone: farmerCtxProfile.phone,
    email: farmerCtxProfile.email,
    farmingExperienceYears: farmerCtxProfile.farmingExperienceYears,
    totalCultivatedAcres: farmerCtxFields.reduce((s, f) => s + f.areaAcres, 0),
    farmingType: 'Conventional',
    organicVerified: false,
    verifiedFarmer: true,
    verificationSource: 'Verified Kisan ID',
    cropsCultivated: Array.from(new Set(farmerCtxFields.map((f) => f.currentCrop))),
    fields: farmerCtxFields.map((f) => ({
      fieldId: f.id,
      fieldName: f.name,
      fieldNumber: f.fieldNumber,
      areaAcres: f.areaAcres,
      soilType: f.soilType,
      currentCrop: f.currentCrop,
      cropVariety: f.cropVariety,
      sowingDate: f.sowingDate,
      growthStage: f.growthStage,
      expectedHarvestDate: f.expectedHarvestDate,
      exactLocation: f.location
    })),
    privacy: myFarmerPrivacy,
    createdAt: '2026-11-01'
  };

  const farmerProfiles: FarmerMarketplaceProfile[] = [
    myFarmerProfile,
    ...extraFarmers.filter((f) => f.id !== myFarmerProfile.id)
  ];

  // Persist to localStorage whenever core marketplace state updates
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          currentUser,
          extraFarmers,
          myFarmerPrivacy,
          buyerProfiles,
          stockListings,
          preBookings,
          conversations,
          messages,
          marketplaceNotifications
        })
      );
    } catch {
      // ignore quota errors
    }
  }, [
    currentUser,
    extraFarmers,
    myFarmerPrivacy,
    buyerProfiles,
    stockListings,
    preBookings,
    conversations,
    messages,
    marketplaceNotifications
  ]);

  const pushMarketplaceNotif = useCallback(
    (notif: Omit<MarketplaceNotification, 'id' | 'read' | 'createdAt'>) => {
      const created: MarketplaceNotification = {
        ...notif,
        id: `m-notif-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        read: false,
        createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMarketplaceNotifications((prev) => [created, ...prev]);

      if (notif.recipientRole === 'farmer') {
        addNotification({
          fieldId: 'marketplace',
          fieldName: 'Farmer Marketplace',
          type: 'harvest',
          title: notif.title,
          message: notif.message,
          date: 'Just now',
          priority: 'high',
          targetTab: notif.targetTab,
          status: 'active'
        });
      }
    },
    [addNotification]
  );

  const registerOrLogin = (input: RegisterAccountInput) => {
    if (input.role === 'buyer') {
      const buyerId = `buyer-${input.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}-${Date.now().toString().slice(-4)}`;
      const newBuyer: BuyerMarketplaceProfile = {
        id: buyerId,
        userId: `user-${buyerId}`,
        companyName: input.companyName?.trim() || `${input.name} Agro Procurement`,
        contactName: input.name,
        category: input.buyerCategory || 'Trader',
        avatarOrLogoUrl: '/crops/paddy.jpg',
        businessAddress: `${input.district}, ${input.state}`,
        district: input.district,
        state: input.state,
        interestedProducts:
          input.interestedProducts && input.interestedProducts.length > 0
            ? input.interestedProducts
            : ['Paddy', 'Banana', 'Groundnut'],
        requiredQuantity: input.requiredQuantity || '5 – 20 Tonnes',
        preferredQuality: 'Grade A Cleaned Produce',
        expectedPurchasingPeriod: 'Immediate & Upcoming Harvest',
        phone: input.phone,
        email: input.email || `${input.name.toLowerCase().replace(/\s+/g, '.')}@buyer.in`,
        verified: false,
        verificationLabel: 'User-Submitted',
        previousActivity: ['Newly registered buyer on AGRONEX Marketplace'],
        privacy: { showPhone: true, showEmail: true, showBusinessAddress: true },
        createdAt: new Date().toISOString().split('T')[0]
      };
      setBuyerProfiles((prev) => [newBuyer, ...prev]);
      setCurrentUser({
        id: buyerId,
        name: input.name,
        role: 'buyer',
        district: input.district,
        state: input.state,
        phone: input.phone,
        email: newBuyer.email,
        companyName: newBuyer.companyName,
        buyerCategory: newBuyer.category,
        isLoggedIn: true
      });
    } else {
      const newFarmerId = farmerCtxProfile.id;
      setCurrentUser({
        id: newFarmerId,
        name: input.name || farmerCtxProfile.name,
        role: 'farmer',
        district: input.district || farmerCtxProfile.district,
        state: input.state || farmerCtxProfile.state,
        phone: input.phone || farmerCtxProfile.phone,
        email: input.email || farmerCtxProfile.email,
        isLoggedIn: true
      });
    }
  };

  const switchDemoRole = (role: AccountRole) => {
    if (role === 'buyer') {
      const b = buyerProfiles[0];
      setCurrentUser({
        id: b.id,
        name: b.contactName,
        role: 'buyer',
        district: b.district,
        state: b.state,
        phone: b.phone,
        email: b.email,
        companyName: b.companyName,
        buyerCategory: b.category,
        isLoggedIn: true
      });
    } else {
      setCurrentUser({
        id: farmerCtxProfile.id,
        name: farmerCtxProfile.name,
        role: 'farmer',
        district: farmerCtxProfile.district,
        state: farmerCtxProfile.state,
        phone: farmerCtxProfile.phone,
        email: farmerCtxProfile.email,
        isLoggedIn: true
      });
    }
  };

  const logoutMarketplace = () => {
    setCurrentUser((prev) => ({ ...prev, isLoggedIn: false }));
  };

  const updateMyFarmerPrivacy = (privacy: Partial<FarmerPrivacySettings>) => {
    if (currentUser.role !== 'farmer') return;
    setMyFarmerPrivacy((prev) => ({ ...prev, ...privacy }));
  };

  const updateMyBuyerProfile = (updates: Partial<BuyerMarketplaceProfile>) => {
    if (currentUser.role !== 'buyer') return;
    setBuyerProfiles((prev) =>
      prev.map((b) => (b.id === currentUser.id ? { ...b, ...updates } : b))
    );
  };

  const addCropListing = (input: NewListingInput) => {
    if (currentUser.role !== 'farmer') {
      return { ok: false, error: 'Only registered farmers can add crop stock listings.' };
    }
    if (!input.cropName.trim() || !input.variety.trim()) {
      return { ok: false, error: 'Crop name and variety are required.' };
    }
    if (input.harvestedStockQty < 0 || input.expectedFutureQty < 0) {
      return { ok: false, error: 'Quantities cannot be negative.' };
    }
    const status: StockStatus =
      input.harvestedStockQty > 0 && !input.isGrowingCrop
        ? 'Available Now'
        : 'Growing – Future Harvest';

    const created: CropStockListing = {
      id: `stk-${Date.now()}`,
      farmerId: myFarmerProfile.id,
      farmerName: myFarmerProfile.name,
      fieldId: input.fieldId,
      fieldName: input.fieldName,
      cropName: input.cropName.trim(),
      variety: input.variety.trim(),
      harvestedStockQty: input.isGrowingCrop ? 0 : Number(input.harvestedStockQty),
      reservedQty: 0,
      unit: input.unit,
      expectedFutureQty: Number(input.expectedFutureQty),
      expectedHarvestDate: input.expectedHarvestDate,
      qualityGrade: input.qualityGrade || 'Standard Farm Grade',
      expectedPricePerUnit: input.expectedPricePerUnit,
      priceUnitLabel: input.priceUnitLabel || `per ${input.unit}`,
      photoUrl: input.photoUrl || '/crops/paddy.jpg',
      status,
      isGrowingCrop: input.isGrowingCrop,
      organicVerified: myFarmerProfile.organicVerified,
      farmingType: myFarmerProfile.farmingType,
      district: myFarmerProfile.district,
      state: myFarmerProfile.state,
      notes: input.notes,
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0]
    };

    setStockListings((prev) => [created, ...prev]);
    return { ok: true };
  };

  const updateCropListing = (
    listingId: string,
    updates: Partial<
      Pick<
        CropStockListing,
        | 'harvestedStockQty'
        | 'expectedFutureQty'
        | 'expectedPricePerUnit'
        | 'status'
        | 'qualityGrade'
        | 'expectedHarvestDate'
      >
    >
  ) => {
    if (currentUser.role !== 'farmer') {
      return { ok: false, error: 'Unauthorized: only farmers can modify stock.' };
    }
    const target = stockListings.find((l) => l.id === listingId);
    if (!target || target.farmerId !== myFarmerProfile.id) {
      return { ok: false, error: 'Unauthorized: you can only modify your own listings.' };
    }

    setStockListings((prev) =>
      prev.map((l) => {
        if (l.id !== listingId) return l;
        const nextHarvested =
          updates.harvestedStockQty !== undefined ? updates.harvestedStockQty : l.harvestedStockQty;
        let nextStatus = updates.status || l.status;
        if (updates.harvestedStockQty !== undefined && !updates.status) {
          const remaining = Math.max(0, nextHarvested - l.reservedQty);
          if (remaining === 0 && l.reservedQty > 0) nextStatus = 'Fully Reserved';
          else if (l.reservedQty > 0) nextStatus = 'Partially Reserved';
          else if (nextHarvested > 0) nextStatus = 'Available Now';
        }
        return {
          ...l,
          ...updates,
          harvestedStockQty: nextHarvested,
          status: nextStatus,
          updatedAt: new Date().toISOString().split('T')[0]
        };
      })
    );
    return { ok: true };
  };

  const deleteCropListing = (listingId: string) => {
    if (currentUser.role !== 'farmer') {
      return { ok: false, error: 'Unauthorized.' };
    }
    const target = stockListings.find((l) => l.id === listingId);
    if (!target || target.farmerId !== myFarmerProfile.id) {
      return { ok: false, error: 'Cannot remove another farmer’s listing.' };
    }
    setStockListings((prev) => prev.filter((l) => l.id !== listingId));
    return { ok: true };
  };

  const submitPreBooking = (input: NewPreBookingInput) => {
    if (currentUser.role !== 'buyer') {
      return { ok: false, error: 'Please switch to a Buyer account to submit pre-bookings.' };
    }
    const listing = stockListings.find((l) => l.id === input.listingId);
    if (!listing) return { ok: false, error: 'Listing not found.' };
    if (input.requestedQty <= 0) {
      return { ok: false, error: 'Requested quantity must be greater than zero.' };
    }

    const bookingId = `pbk-${Date.now()}`;
    const now = new Date().toLocaleString();
    const initialStatus: PreBookingStatus = 'Awaiting Farmer Confirmation';

    const booking: PreBookingRequest = {
      id: bookingId,
      listingId: listing.id,
      farmerId: listing.farmerId,
      farmerName: listing.farmerName,
      buyerId: currentUser.id,
      buyerName: currentUser.name,
      buyerCompany: currentUser.companyName || currentUser.name,
      cropName: listing.cropName,
      variety: listing.variety,
      requestedQty: input.requestedQty,
      unit: listing.unit,
      expectedHarvestDate: listing.expectedHarvestDate,
      offeredPricePerUnit: input.offeredPricePerUnit,
      negotiationPreference: input.negotiationPreference,
      deliveryLocation: input.deliveryLocation,
      additionalRequirements: input.additionalRequirements,
      buyerContact: input.buyerContact,
      status: initialStatus,
      statusHistory: [
        {
          status: 'Request Submitted',
          note: `Buyer requested ${input.requestedQty} ${listing.unit} of ${listing.cropName}.`,
          timestamp: now,
          actor: 'buyer'
        },
        {
          status: 'Awaiting Farmer Confirmation',
          note: 'Sent to farmer for quantity & price review. Stock not yet deducted.',
          timestamp: now,
          actor: 'buyer'
        }
      ],
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0]
    };

    // IMPORTANT: Do NOT deduct or reserve stock yet until confirmation step!
    setPreBookings((prev) => [booking, ...prev]);

    pushMarketplaceNotif({
      recipientRole: 'farmer',
      recipientId: listing.farmerId,
      type: 'prebooking_request',
      title: `New Pre-Booking Request (${listing.cropName})`,
      message: `${booking.buyerCompany} requested ${input.requestedQty} ${listing.unit} of ${listing.cropName} (${listing.variety}).`,
      targetTab: 'farmer-marketplace',
      bookingId
    });

    return { ok: true, bookingId };
  };

  const respondToPreBooking = (
    bookingId: string,
    action: 'accept' | 'reject' | 'counter' | 'confirm' | 'complete' | 'cancel',
    options?: { counterQty?: number; counterPrice?: number; note?: string }
  ) => {
    const booking = preBookings.find((b) => b.id === bookingId);
    if (!booking) return { ok: false, error: 'Booking not found.' };

    const now = new Date().toLocaleString();

    if ((action === 'accept' || action === 'reject' || action === 'counter') && currentUser.role !== 'farmer') {
      return { ok: false, error: 'Only the farmer can accept, counter, or reject this request.' };
    }

    let nextStatus: PreBookingStatus = booking.status;
    let stepNote = options?.note || '';

    if (action === 'accept') {
      nextStatus = 'Confirmed';
      stepNote = stepNote || 'Farmer accepted and confirmed reservation. Stock updated.';
    } else if (action === 'confirm') {
      nextStatus = 'Confirmed';
      stepNote = stepNote || 'Order confirmed by both parties. Stock reserved.';
    } else if (action === 'reject') {
      nextStatus = 'Rejected';
      stepNote = stepNote || 'Farmer could not fulfill this request.';
    } else if (action === 'counter') {
      nextStatus = 'Negotiation';
      stepNote =
        stepNote ||
        `Farmer proposed ${options?.counterQty ?? booking.requestedQty} ${booking.unit} at ₹${options?.counterPrice ?? booking.offeredPricePerUnit ?? 'TBD'}.`;
    } else if (action === 'complete') {
      nextStatus = 'Completed';
      stepNote = stepNote || 'Delivery marked completed.';
    } else if (action === 'cancel') {
      nextStatus = 'Cancelled';
      stepNote = stepNote || 'Booking cancelled.';
    }

    // Reserve stock ONLY when transitioning into Confirmed!
    if (nextStatus === 'Confirmed' && booking.status !== 'Confirmed') {
      const agreedQty = booking.farmerCounterQty || booking.requestedQty;
      setStockListings((prev) =>
        prev.map((l) => {
          if (l.id !== booking.listingId) return l;
          const totalPool = l.isGrowingCrop ? l.expectedFutureQty : l.harvestedStockQty;
          const nextReserved = Math.min(totalPool, l.reservedQty + agreedQty);
          const remaining = Math.max(0, totalPool - nextReserved);
          const nextStockStatus: StockStatus =
            remaining === 0
              ? 'Fully Reserved'
              : l.isGrowingCrop
              ? 'Partially Reserved'
              : 'Partially Reserved';
          return {
            ...l,
            reservedQty: nextReserved,
            status: nextStockStatus,
            updatedAt: new Date().toISOString().split('T')[0]
          };
        })
      );
    }

    setPreBookings((prev) =>
      prev.map((b) =>
        b.id === bookingId
          ? {
              ...b,
              status: nextStatus,
              farmerCounterQty: options?.counterQty ?? b.farmerCounterQty,
              farmerCounterPrice: options?.counterPrice ?? b.farmerCounterPrice,
              farmerResponseNote: options?.note ?? b.farmerResponseNote,
              statusHistory: [
                ...b.statusHistory,
                {
                  status: nextStatus,
                  note: stepNote,
                  timestamp: now,
                  actor: currentUser.role
                }
              ],
              updatedAt: new Date().toISOString().split('T')[0]
            }
          : b
      )
    );

    const notifyRole: AccountRole = currentUser.role === 'farmer' ? 'buyer' : 'farmer';
    pushMarketplaceNotif({
      recipientRole: notifyRole,
      recipientId: notifyRole === 'buyer' ? booking.buyerId : booking.farmerId,
      type: nextStatus === 'Confirmed' ? 'reservation_confirmed' : 'booking_update',
      title: `Pre-Booking ${nextStatus}: ${booking.cropName}`,
      message: stepNote,
      targetTab: notifyRole === 'buyer' ? 'buyer-dashboard' : 'farmer-marketplace',
      bookingId
    });

    return { ok: true };
  };

  const openChatWithPartner = ({
    partnerRole,
    partnerId,
    listingId,
    cropContext
  }: {
    partnerRole: AccountRole;
    partnerId: string;
    listingId?: string;
    cropContext?: string;
  }) => {
    const farmerId = partnerRole === 'farmer' ? partnerId : myFarmerProfile.id;
    const buyerId = partnerRole === 'buyer' ? partnerId : currentUser.id;

    const existing = conversations.find(
      (c) => c.farmerId === farmerId && c.buyerId === buyerId
    );

    if (existing) {
      setActiveConversationId(existing.id);
      setIsChatOpen(true);
      return;
    }

    const farmer = farmerProfiles.find((f) => f.id === farmerId) || myFarmerProfile;
    const buyer = buyerProfiles.find((b) => b.id === buyerId) || buyerProfiles[0];

    const newConv: MarketplaceConversation = {
      id: `conv-${Date.now()}`,
      farmerId: farmer.id,
      farmerName: farmer.name,
      farmerLocation: `${farmer.district}, ${farmer.state}`,
      buyerId: buyer.id,
      buyerName: buyer.contactName,
      buyerCompany: buyer.companyName,
      buyerLocation: `${buyer.district}, ${buyer.state}`,
      listingId,
      cropContext,
      lastMessagePreview: cropContext ? `Enquiry about ${cropContext}` : 'Conversation started',
      lastMessageAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      unreadForFarmer: 0,
      unreadForBuyer: 0
    };

    setConversations((prev) => [newConv, ...prev]);
    setActiveConversationId(newConv.id);
    setIsChatOpen(true);
  };

  const sendChatMessage = ({
    conversationId,
    type,
    text,
    voiceDataUrl,
    voiceDurationSec,
    imageDataUrl,
    imageCaption,
    lang
  }: {
    conversationId: string;
    type: 'text' | 'voice' | 'image';
    text?: string;
    voiceDataUrl?: string;
    voiceDurationSec?: number;
    imageDataUrl?: string;
    imageCaption?: string;
    lang: Language;
  }) => {
    const conv = conversations.find((c) => c.id === conversationId);
    if (!conv) return;

    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const msg: MarketplaceChatMessage = {
      id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      conversationId,
      senderId: currentUser.id,
      senderRole: currentUser.role,
      senderName: currentUser.name,
      type,
      text,
      voiceDataUrl,
      voiceDurationSec,
      imageDataUrl,
      imageCaption,
      originalLang: lang,
      timestamp: now,
      read: false
    };

    const preview =
      type === 'voice'
        ? `🎤 Voice message (${voiceDurationSec || 0}s)`
        : type === 'image'
        ? `📷 Photo${imageCaption ? `: ${imageCaption}` : ''}`
        : text || '';

    setMessages((prev) => [...prev, msg]);
    setConversations((prev) =>
      prev.map((c) =>
        c.id === conversationId
          ? {
              ...c,
              lastMessagePreview: preview,
              lastMessageAt: now,
              unreadForFarmer: currentUser.role === 'buyer' ? c.unreadForFarmer + 1 : c.unreadForFarmer,
              unreadForBuyer: currentUser.role === 'farmer' ? c.unreadForBuyer + 1 : c.unreadForBuyer
            }
          : c
      )
    );

    const recipientRole: AccountRole = currentUser.role === 'farmer' ? 'buyer' : 'farmer';
    pushMarketplaceNotif({
      recipientRole,
      recipientId: recipientRole === 'buyer' ? conv.buyerId : conv.farmerId,
      type: 'chat_message',
      title: `New Message from ${currentUser.name}`,
      message: preview,
      targetTab: recipientRole === 'buyer' ? 'buyer-dashboard' : 'farmer-marketplace',
      conversationId
    });
  };

  const markConversationRead = (conversationId: string) => {
    setConversations((prev) =>
      prev.map((c) =>
        c.id === conversationId
          ? {
              ...c,
              unreadForFarmer: currentUser.role === 'farmer' ? 0 : c.unreadForFarmer,
              unreadForBuyer: currentUser.role === 'buyer' ? 0 : c.unreadForBuyer
            }
          : c
      )
    );
  };

  const markNotificationRead = (id: string) => {
    setMarketplaceNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllNotificationsRead = () => {
    setMarketplaceNotifications((prev) =>
      prev.map((n) => (n.recipientRole === currentUser.role ? { ...n, read: true } : n))
    );
  };

  return (
    <MarketplaceContext.Provider
      value={{
        currentUser,
        registerOrLogin,
        switchDemoRole,
        logoutMarketplace,
        farmerProfiles,
        buyerProfiles,
        updateMyFarmerPrivacy,
        updateMyBuyerProfile,
        stockListings,
        addCropListing,
        updateCropListing,
        deleteCropListing,
        preBookings,
        submitPreBooking,
        respondToPreBooking,
        conversations,
        messages,
        activeConversationId,
        setActiveConversationId,
        isChatOpen,
        setIsChatOpen,
        openChatWithPartner,
        sendChatMessage,
        markConversationRead,
        marketplaceNotifications,
        markNotificationRead,
        markAllNotificationsRead
      }}
    >
      {children}
    </MarketplaceContext.Provider>
  );
}

export function useMarketplace() {
  const ctx = useContext(MarketplaceContext);
  if (!ctx) {
    throw new Error('useMarketplace must be used within a MarketplaceProvider');
  }
  return ctx;
}
