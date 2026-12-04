import { Language } from '../types';
import {
  CropStockListing,
  FarmerMarketplaceProfile,
  StockUnit
} from '../types/marketplace';

export interface ParsedCropSearchQuery {
  rawQuery: string;
  detectedCrop: string | null;
  requestedQty: number | null;
  requestedUnit: StockUnit | null;
  detectedLocation: string | null;
  preferAvailableNow: boolean;
  preferFutureHarvest: boolean;
}

export interface AICropSearchMatch {
  listing: CropStockListing;
  farmer: FarmerMarketplaceProfile | undefined;
  relevanceScore: number;
  bucket: 'available_now' | 'future_harvest';
  matchReason: string;
}

const CROP_SYNONYMS: { canonical: string; terms: string[] }[] = [
  { canonical: 'Paddy', terms: ['paddy', 'rice', 'nellu', 'நெல்', 'धान', 'samba', 'ponni', 'cr 1009'] },
  { canonical: 'Banana', terms: ['banana', 'plantain', 'vazhai', 'வாழை', 'केला', 'grand naine', 'yelakki'] },
  { canonical: 'Coconut', terms: ['coconut', 'copra', 'thengai', 'தென்னை', 'नारियल'] },
  { canonical: 'Sugarcane', terms: ['sugarcane', 'cane', 'karumbu', 'கரும்பு', 'गन्ना'] },
  { canonical: 'Turmeric', terms: ['turmeric', 'manjal', 'மஞ்சள்', 'हल्दी', 'erode'] },
  { canonical: 'Groundnut', terms: ['groundnut', 'peanut', 'kadiri', 'நிலக்கடலை', 'मूंगफली'] },
  { canonical: 'Cotton', terms: ['cotton', 'paruthi', 'பருத்தி', 'कपास'] },
  { canonical: 'Maize', terms: ['maize', 'corn', 'makka', 'மக்காச்சோளம்', 'मक्का'] },
  { canonical: 'Ragi', terms: ['ragi', 'millet', 'kelvaragu', 'கேழ்வரகு', 'रागी'] }
];

const LOCATION_KEYWORDS = [
  'thanjavur',
  'tamil nadu',
  'coimbatore',
  'erode',
  'madurai',
  'tiruchirappalli',
  'trichy',
  'salem',
  'karur',
  'theni',
  'andhra',
  'karnataka',
  'kerala',
  'maharashtra'
];

export function parseBuyerNaturalQuery(query: string): ParsedCropSearchQuery {
  const q = query.trim().toLowerCase();

  let detectedCrop: string | null = null;
  for (const entry of CROP_SYNONYMS) {
    if (entry.terms.some((t) => q.includes(t))) {
      detectedCrop = entry.canonical;
      break;
    }
  }

  let requestedQty: number | null = null;
  let requestedUnit: StockUnit | null = null;
  const qtyMatch = q.match(/(\d+(?:\.\d+)?)\s*(tonnes?|tons?|mt|quintals?|qtl|kgs?|kilograms?)/i);
  if (qtyMatch) {
    requestedQty = parseFloat(qtyMatch[1]);
    const u = qtyMatch[2].toLowerCase();
    if (u.startsWith('ton') || u === 'mt') requestedUnit = 'tonne';
    else if (u.startsWith('q')) requestedUnit = 'quintal';
    else requestedUnit = 'kg';
  }

  let detectedLocation: string | null = null;
  for (const loc of LOCATION_KEYWORDS) {
    if (q.includes(loc)) {
      detectedLocation = loc;
      break;
    }
  }

  const preferAvailableNow =
    q.includes('available') ||
    q.includes('ready') ||
    q.includes('now') ||
    q.includes('harvested') ||
    q.includes('immediate');

  const preferFutureHarvest =
    q.includes('next month') ||
    q.includes('upcoming') ||
    q.includes('future') ||
    q.includes('harvesting') ||
    q.includes('growing') ||
    q.includes('pre-book') ||
    q.includes('prebook');

  return {
    rawQuery: query,
    detectedCrop,
    requestedQty,
    requestedUnit,
    detectedLocation,
    preferAvailableNow,
    preferFutureHarvest
  };
}

function toTonnes(qty: number, unit: StockUnit): number {
  if (unit === 'tonne') return qty;
  if (unit === 'quintal') return qty * 0.1;
  return qty * 0.001;
}

export function runAICropSearch(
  query: string,
  listings: CropStockListing[],
  farmers: FarmerMarketplaceProfile[]
): { parsed: ParsedCropSearchQuery; matches: AICropSearchMatch[] } {
  const parsed = parseBuyerNaturalQuery(query);
  const q = query.trim().toLowerCase();

  const matches: AICropSearchMatch[] = [];

  for (const listing of listings) {
    if (listing.status === 'Unavailable' || listing.status === 'Sold') continue;

    const farmer = farmers.find((f) => f.id === listing.farmerId);
    const cropLower = listing.cropName.toLowerCase();
    const varietyLower = listing.variety.toLowerCase();
    const locLower = `${listing.district} ${listing.state} ${farmer?.village || ''}`.toLowerCase();

    let score = 0;
    const reasons: string[] = [];

    // 1. Crop match
    if (parsed.detectedCrop) {
      const syn = CROP_SYNONYMS.find((s) => s.canonical === parsed.detectedCrop);
      const isCropMatch =
        cropLower.includes(parsed.detectedCrop.toLowerCase()) ||
        (syn ? syn.terms.some((t) => cropLower.includes(t) || varietyLower.includes(t)) : false);
      if (!isCropMatch) continue;
      score += 50;
      reasons.push(`Matches requested crop (${listing.cropName})`);
    } else if (q.length > 0) {
      const genericHit =
        cropLower.includes(q) ||
        varietyLower.includes(q) ||
        locLower.includes(q) ||
        listing.farmerName.toLowerCase().includes(q);
      if (!genericHit) continue;
      score += 35;
      reasons.push(`Matches keyword "${query.trim()}"`);
    } else {
      score += 20;
    }

    // 2. Remaining current stock vs growing crop
    const remainingNow = Math.max(0, listing.harvestedStockQty - listing.reservedQty);
    const hasCurrentStock = remainingNow > 0 && !listing.isGrowingCrop;
    const bucket: 'available_now' | 'future_harvest' = hasCurrentStock
      ? 'available_now'
      : 'future_harvest';

    if (hasCurrentStock) {
      score += parsed.preferFutureHarvest ? 10 : 25;
      reasons.push(`${remainingNow} ${listing.unit} harvested & available now`);
    } else if (listing.expectedFutureQty > 0) {
      score += parsed.preferAvailableNow ? 5 : 20;
      reasons.push(
        `Growing crop (~${listing.expectedFutureQty} ${listing.unit} expected ${listing.expectedHarvestDate})`
      );
    }

    // 3. Quantity comparison
    if (parsed.requestedQty && parsed.requestedUnit) {
      const reqTonnes = toTonnes(parsed.requestedQty, parsed.requestedUnit);
      const availTonnes = toTonnes(
        hasCurrentStock ? remainingNow : listing.expectedFutureQty,
        listing.unit
      );
      if (availTonnes >= reqTonnes) {
        score += 15;
        reasons.push(`Meets your ${parsed.requestedQty} ${parsed.requestedUnit} requirement`);
      } else if (availTonnes > 0) {
        score += 5;
        reasons.push(`Partial supply available (${availTonnes.toFixed(1)}t of ${reqTonnes.toFixed(1)}t)`);
      }
    }

    // 4. Location match
    if (parsed.detectedLocation) {
      if (locLower.includes(parsed.detectedLocation)) {
        score += 20;
        reasons.push(`Located in ${listing.district}, ${listing.state}`);
      }
    }

    // 5. Verified boost
    if (farmer?.verifiedFarmer) score += 5;

    matches.push({
      listing,
      farmer,
      relevanceScore: score,
      bucket,
      matchReason: reasons.join(' • ')
    });
  }

  matches.sort((a, b) => {
    if (parsed.preferAvailableNow && a.bucket !== b.bucket) {
      return a.bucket === 'available_now' ? -1 : 1;
    }
    if (parsed.preferFutureHarvest && a.bucket !== b.bucket) {
      return a.bucket === 'future_harvest' ? -1 : 1;
    }
    return b.relevanceScore - a.relevanceScore;
  });

  return { parsed, matches };
}

const PHRASE_TRANSLATIONS: Record<Language, Record<string, string>> = {
  en: {},
  ta: {
    hello: 'வணக்கம்',
    paddy: 'நெல்',
    banana: 'வாழை',
    sugarcane: 'கரும்பு',
    coconut: 'தேங்காய்',
    turmeric: 'மஞ்சள்',
    groundnut: 'நிலக்கடலை',
    available: 'கிடைக்கிறது',
    harvest: 'அறுவடை',
    price: 'விலை',
    quintal: 'குவிண்டால்',
    tonne: 'டன்',
    'pre-book': 'முன்பதிவு',
    confirmed: 'உறுதி செய்யப்பட்டது',
    quality: 'தரம்',
    delivery: 'டெலிவரி'
  },
  hi: {
    hello: 'नमस्ते',
    paddy: 'धान',
    banana: 'केला',
    sugarcane: 'गन्ना',
    coconut: 'नारियल',
    turmeric: 'हल्दी',
    groundnut: 'मूंगफली',
    available: 'उपलब्ध',
    harvest: 'कटाई',
    price: 'कीमत',
    quintal: 'क्विंटल',
    tonne: 'टन',
    'pre-book': 'प्री-बुक',
    confirmed: 'पुष्ट',
    quality: 'गुणवत्ता',
    delivery: 'डिलीवरी'
  },
  te: {
    hello: 'నమస్కారం',
    paddy: 'వరి',
    banana: 'అరటి',
    sugarcane: 'చెరకు',
    coconut: 'కొబ్బరి',
    turmeric: 'పసుపు',
    groundnut: 'వేరుశెనగ',
    available: 'అందుబాటులో ఉంది',
    harvest: 'పంట కోత',
    price: 'ధర',
    quintal: 'క్వింటాల్',
    tonne: 'టన్ను',
    confirmed: 'నిర్ధారించబడింది'
  },
  kn: {
    hello: 'ನಮಸ್ಕಾರ',
    paddy: 'ಭತ್ತ',
    banana: 'ಬಾಳೆಹಣ್ಣು',
    sugarcane: 'ಕಬ್ಬು',
    coconut: 'ತೆಂಗಿನಕಾಯಿ',
    turmeric: 'ಅರಿಶಿನ',
    groundnut: 'ಕಡಲೆಕಾಯಿ',
    available: 'ಲಭ್ಯವಿದೆ',
    harvest: 'ಕೊಯ್ಲು',
    price: 'ಬೆಲೆ',
    confirmed: 'ದೃಢೀಕರಿಸಲಾಗಿದೆ'
  },
  ml: {
    hello: 'നമസ്കാരം',
    paddy: 'നെല്ല്',
    banana: 'വാഴപ്പഴം',
    sugarcane: 'കരിമ്പ്',
    coconut: 'തേങ്ങ',
    turmeric: 'മഞ്ഞൾ',
    available: 'ലഭ്യമാണ്',
    harvest: 'വിളവെടുപ്പ്',
    price: 'വില',
    confirmed: 'സ്ഥിരീകരിച്ചു'
  }
};

export function translateMarketplaceMessage(
  originalText: string,
  targetLang: Language
): string {
  if (!originalText.trim()) return '';
  if (targetLang === 'en') {
    return `[EN] ${originalText}`;
  }
  const dict = PHRASE_TRANSLATIONS[targetLang] || {};
  let translated = originalText;
  for (const [eng, loc] of Object.entries(dict)) {
    const regex = new RegExp(`\\b${eng}\\b`, 'gi');
    translated = translated.replace(regex, `${loc} (${eng})`);
  }
  return translated;
}
