import { Language, SoilType, GrowthStageName } from './index';

export type AccountRole = 'farmer' | 'buyer';

export type BuyerCategory =
  | 'Wholesaler'
  | 'Retailer'
  | 'Trader'
  | 'Exporter'
  | 'Food Processing Company'
  | 'Agri Co-op';

export type StockStatus =
  | 'Available Now'
  | 'Growing – Future Harvest'
  | 'Partially Reserved'
  | 'Fully Reserved'
  | 'Sold'
  | 'Unavailable';

export type PreBookingStatus =
  | 'Request Submitted'
  | 'Awaiting Farmer Confirmation'
  | 'Negotiation'
  | 'Accepted'
  | 'Rejected'
  | 'Confirmed'
  | 'Completed'
  | 'Cancelled';

export type FarmingType = 'Conventional' | 'Organic (Verified)' | 'Natural Farming' | 'Integrated';

export interface FarmerPrivacySettings {
  showPhone: boolean;
  showEmail: boolean;
  showExactPlotLocation: boolean;
  showExperienceAndLand: boolean;
}

export interface BuyerPrivacySettings {
  showPhone: boolean;
  showEmail: boolean;
  showBusinessAddress: boolean;
}

export interface MarketplaceAuthUser {
  id: string;
  name: string;
  role: AccountRole;
  district: string;
  state: string;
  phone: string;
  email: string;
  companyName?: string;
  buyerCategory?: BuyerCategory;
  isLoggedIn: boolean;
}

export interface FarmerMarketplaceFieldSummary {
  fieldId: string;
  fieldName: string;
  fieldNumber: number;
  areaAcres: number;
  soilType: SoilType;
  currentCrop: string;
  cropVariety: string;
  sowingDate: string;
  growthStage: GrowthStageName;
  expectedHarvestDate: string;
  exactLocation: string;
}

export interface FarmerMarketplaceProfile {
  id: string;
  userId: string;
  name: string;
  tamilName?: string;
  avatarUrl: string;
  village: string;
  district: string;
  state: string;
  phone: string;
  email: string;
  farmingExperienceYears: number;
  totalCultivatedAcres: number;
  farmingType: FarmingType;
  organicVerified: boolean;
  verifiedFarmer: boolean;
  verificationSource: 'Verified Kisan ID' | 'User-Submitted';
  cropsCultivated: string[];
  fields: FarmerMarketplaceFieldSummary[];
  privacy: FarmerPrivacySettings;
  createdAt: string;
}

export interface BuyerMarketplaceProfile {
  id: string;
  userId: string;
  companyName: string;
  contactName: string;
  category: BuyerCategory;
  avatarOrLogoUrl: string;
  businessAddress: string;
  district: string;
  state: string;
  interestedProducts: string[];
  requiredQuantity: string;
  preferredQuality: string;
  expectedPurchasingPeriod: string;
  phone: string;
  email: string;
  verified: boolean;
  verificationLabel: 'Verified Business' | 'User-Submitted';
  previousActivity: string[];
  privacy: BuyerPrivacySettings;
  createdAt: string;
}

export type StockUnit = 'kg' | 'quintal' | 'tonne';

export interface CropStockListing {
  id: string;
  farmerId: string;
  farmerName: string;
  fieldId?: string;
  fieldName?: string;
  cropName: string;
  variety: string;
  harvestedStockQty: number;
  reservedQty: number;
  unit: StockUnit;
  expectedFutureQty: number;
  expectedHarvestDate: string;
  qualityGrade: string;
  expectedPricePerUnit?: number;
  priceUnitLabel: string;
  photoUrl: string;
  status: StockStatus;
  isGrowingCrop: boolean;
  organicVerified: boolean;
  farmingType: FarmingType;
  district: string;
  state: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface PreBookingStatusStep {
  status: PreBookingStatus;
  note: string;
  timestamp: string;
  actor: 'buyer' | 'farmer';
}

export interface PreBookingRequest {
  id: string;
  listingId: string;
  farmerId: string;
  farmerName: string;
  buyerId: string;
  buyerName: string;
  buyerCompany: string;
  cropName: string;
  variety: string;
  requestedQty: number;
  unit: StockUnit;
  expectedHarvestDate: string;
  offeredPricePerUnit?: number;
  negotiationPreference: 'Fixed Price' | 'Open to Negotiation' | 'Market Rate at Harvest';
  deliveryLocation: string;
  additionalRequirements: string;
  buyerContact: string;
  status: PreBookingStatus;
  farmerCounterQty?: number;
  farmerCounterPrice?: number;
  farmerResponseNote?: string;
  statusHistory: PreBookingStatusStep[];
  createdAt: string;
  updatedAt: string;
}

export interface MarketplaceChatMessage {
  id: string;
  conversationId: string;
  senderId: string;
  senderRole: AccountRole;
  senderName: string;
  type: 'text' | 'voice' | 'image';
  text?: string;
  voiceDataUrl?: string;
  voiceDurationSec?: number;
  imageDataUrl?: string;
  imageCaption?: string;
  originalLang: Language;
  translations?: Partial<Record<Language, string>>;
  timestamp: string;
  read: boolean;
}

export interface MarketplaceConversation {
  id: string;
  farmerId: string;
  farmerName: string;
  farmerLocation: string;
  buyerId: string;
  buyerName: string;
  buyerCompany: string;
  buyerLocation: string;
  listingId?: string;
  cropContext?: string;
  lastMessagePreview: string;
  lastMessageAt: string;
  unreadForFarmer: number;
  unreadForBuyer: number;
}

export interface MarketplaceNotification {
  id: string;
  recipientRole: AccountRole;
  recipientId: string;
  type:
    | 'new_enquiry'
    | 'chat_message'
    | 'prebooking_request'
    | 'booking_update'
    | 'reservation_confirmed'
    | 'stock_update'
    | 'farmer_match';
  title: string;
  message: string;
  targetTab: string;
  conversationId?: string;
  bookingId?: string;
  read: boolean;
  createdAt: string;
}
