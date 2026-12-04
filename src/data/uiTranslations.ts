import { Language } from '../types';

export interface UILabels {
  workspace: string;
  farmModules: string;
  buyerModules: string;
  homepage: string;
  chat: string;
  notifications: string;
  modules: {
    dashboard: string;
    cropSelection: string;
    cropDoctor: string;
    agroAi: string;
    schemes: string;
    profitCalc: string;
    sprayAdvisor: string;
    intercropSim: string;
    farmerMarketplace: string;
    buyerDashboard: string;
    buyerFarmers: string;
    buyerBookings: string;
  };
  marketplace: {
    farmerTitle: string;
    farmerDesc: string;
    discoverBuyers: string;
    liveFarmStock: string;
    preBookingRequests: string;
    viewProfile: string;
    chatWithBuyer: string;
    addCropListing: string;
    buyerModuleLabel: string;
    buyerWelcomePrefix: string;
    buyerHeroDesc: string;
    activeConversations: string;
    preBookedOrders: string;
    aiDiscoveryBadge: string;
    buyerSearchTitle: string;
    buyerSearchPlaceholder: string;
    sortLabel: string;
    trySearching: string;
    kpiAvailableStock: string;
    kpiFarmersOffering: string;
    kpiFutureHarvests: string;
    kpiPreBookedOrders: string;
    kpiPendingEnquiries: string;
    kpiActiveChats: string;
    tabAiResults: string;
    tabFarmerDirectory: string;
    tabPreBookings: string;
    harvestedAvailableHeading: string;
    futureHarvestHeading: string;
    availableNowLabel: string;
    nextHarvestLabel: string;
    expectedPriceLabel: string;
    viewFarmer: string;
    chatWithFarmer: string;
    preBookProduct: string;
    preBookHarvest: string;
  };
}

const LABELS: Record<Language, UILabels> = {
  en: {
    workspace: 'AGRONEX Workspace',
    farmModules: 'Farm Modules',
    buyerModules: 'Buyer Modules',
    homepage: 'Homepage',
    chat: 'Chat',
    notifications: 'Notifications',
    modules: {
      dashboard: 'Farm Dashboard',
      cropSelection: 'Crop Selection & Growth',
      cropDoctor: 'AI Crop Doctor',
      agroAi: 'AGRI AI Assistant',
      schemes: 'Government Schemes',
      profitCalc: 'Profit & Loss',
      sprayAdvisor: 'Spray & Irrigation',
      intercropSim: 'Intercrop & Risk Management',
      farmerMarketplace: 'Farmer Marketplace',
      buyerDashboard: 'Buyer Dashboard & AI Search',
      buyerFarmers: 'Farmer Discovery Directory',
      buyerBookings: 'Pre-Bookings & Orders'
    },
    marketplace: {
      farmerTitle: 'Farmer Marketplace & Direct Trade',
      farmerDesc:
        'Connect directly with verified agricultural buyers, rice mills, exporters, and food processors. Manage your live farm stock, future harvests, and buyer pre-booking requests.',
      discoverBuyers: 'Discover Buyers',
      liveFarmStock: 'Live Farm Stock',
      preBookingRequests: 'Pre-Booking Requests',
      viewProfile: 'View Profile',
      chatWithBuyer: 'Chat with Buyer',
      addCropListing: 'Add Crop Listing',
      buyerModuleLabel: 'Module 10 • Dedicated B2B Buyer Dashboard',
      buyerWelcomePrefix: 'Welcome,',
      buyerHeroDesc:
        'Source verified crops directly from Indian farmers. Search live harvested stock and upcoming harvests, chat with farmers, and pre-book produce securely.',
      activeConversations: 'Active Conversations',
      preBookedOrders: 'Pre-Booked Orders',
      aiDiscoveryBadge: 'AI-Powered Crop Discovery',
      buyerSearchTitle: 'Find the Right Farmers and Agricultural Products',
      buyerSearchPlaceholder: 'Search for paddy, banana, coconut, cotton, turmeric or any agricultural product...',
      sortLabel: 'Sort:',
      trySearching: 'Try searching:',
      kpiAvailableStock: 'Available Stock',
      kpiFarmersOffering: 'Farmers Offering',
      kpiFutureHarvests: 'Future Harvests',
      kpiPreBookedOrders: 'Pre-Booked Orders',
      kpiPendingEnquiries: 'Pending Enquiries',
      kpiActiveChats: 'Active Chats',
      tabAiResults: 'AI Search Results & Marketplace',
      tabFarmerDirectory: 'Farmer Discovery Directory',
      tabPreBookings: 'Pre-Bookings & Orders',
      harvestedAvailableHeading: '1. Currently Harvested & Available Now',
      futureHarvestHeading: '2. Growing Crops — Upcoming Future Harvest',
      availableNowLabel: 'Available Now',
      nextHarvestLabel: 'Next Harvest',
      expectedPriceLabel: 'Expected Price',
      viewFarmer: 'View Farmer',
      chatWithFarmer: 'Chat',
      preBookProduct: 'Pre-Book Product',
      preBookHarvest: 'Pre-Book Harvest'
    }
  },
  ta: {
    workspace: 'AGRONEX பணியிடம்',
    farmModules: 'பண்ணை தொகுதிகள்',
    buyerModules: 'கொள்முதலாளர் தொகுதிகள்',
    homepage: 'முகப்பு',
    chat: 'உரையாடல்',
    notifications: 'அறிவிப்புகள்',
    modules: {
      dashboard: 'பண்ணை டாஷ்போர்டு',
      cropSelection: 'பயிர் தேர்வு & வளர்ச்சி',
      cropDoctor: 'AI பயிர் மருத்துவர்',
      agroAi: 'AGRI AI உதவியாளர்',
      schemes: 'அரசு திட்டங்கள்',
      profitCalc: 'லாபம் & நஷ்டம்',
      sprayAdvisor: 'தெளிப்பு & நீர்ப்பாசனம்',
      intercropSim: 'ஊடுபயிர் & ஆபத்து',
      farmerMarketplace: 'விவசாயி சந்தை',
      buyerDashboard: 'கொள்முதலாளர் டாஷ்போர்டு & AI',
      buyerFarmers: 'விவசாயிகள் பட்டியல்',
      buyerBookings: 'முன்பதிவு & ஆர்டர்கள்'
    },
    marketplace: {
      farmerTitle: 'விவசாயி சந்தை & நேரடி வர்த்தகம்',
      farmerDesc:
        'சரிபார்க்கப்பட்ட கொள்முதலாளர்கள், அரிசி ஆலைகள் மற்றும் ஏற்றுமதியாளர்களுடன் நேரடியாக இணையுங்கள். உங்கள் கையிருப்பு மற்றும் முன்பதிவுகளை நிர்வகியுங்கள்.',
      discoverBuyers: 'கொள்முதலாளர்கள்',
      liveFarmStock: 'நேரடி பண்ணை கையிருப்பு',
      preBookingRequests: 'முன்பதிவு கோரிக்கைகள்',
      viewProfile: 'விவரம் பார்க்க',
      chatWithBuyer: 'உரையாடு',
      addCropListing: 'பயிர் சேர்க்க',
      buyerModuleLabel: 'தொகுதி 10 • கொள்முதலாளர் டாஷ்போர்டு',
      buyerWelcomePrefix: 'வரவேற்கிறோம்,',
      buyerHeroDesc:
        'இந்திய விவசாயிகளிடமிருந்து நேரடியாக பயிர்களை கொள்முதல் செய்யுங்கள். தற்போதைய கையிருப்பு மற்றும் வரவிருக்கும் அறுவடைகளைத் தேடி முன்பதிவு செய்யுங்கள்.',
      activeConversations: 'செயலில் உள்ள உரையாடல்கள்',
      preBookedOrders: 'முன்பதிவு ஆர்டர்கள்',
      aiDiscoveryBadge: 'AI பயிர் தேடல்',
      buyerSearchTitle: 'சரியான விவசாயிகள் மற்றும் வேளாண் பொருட்களைக் கண்டறியவும்',
      buyerSearchPlaceholder: 'நெல், வாழை, தேங்காய், பருத்தி, மஞ்சள் அல்லது எந்தப் பயிரையும் தேடுங்கள்...',
      sortLabel: 'வரிசை:',
      trySearching: 'மாதிரி தேடல்கள்:',
      kpiAvailableStock: 'உடனடி கையிருப்பு',
      kpiFarmersOffering: 'விவசாயிகள்',
      kpiFutureHarvests: 'வரும் அறுவடைகள்',
      kpiPreBookedOrders: 'முன்பதிவு ஆர்டர்கள்',
      kpiPendingEnquiries: 'நிலுவை கோரிக்கைகள்',
      kpiActiveChats: 'உரையாடல்கள்',
      tabAiResults: 'AI தேடல் முடிவுகள் & சந்தை',
      tabFarmerDirectory: 'விவசாயிகள் பட்டியல்',
      tabPreBookings: 'முன்பதிவு & ஆர்டர்கள்',
      harvestedAvailableHeading: '1. அறுவடை செய்யப்பட்டு உடனடியாக கிடைக்கும் கையிருப்பு',
      futureHarvestHeading: '2. வளரும் பயிர்கள் — வரவிருக்கும் அறுவடை',
      availableNowLabel: 'தற்போதைய கையிருப்பு',
      nextHarvestLabel: 'அடுத்த அறுவடை',
      expectedPriceLabel: 'எதிர்பார்க்கும் விலை',
      viewFarmer: 'விவசாயி விவரம்',
      chatWithFarmer: 'உரையாடு',
      preBookProduct: 'முன்பதிவு செய்',
      preBookHarvest: 'அறுவடை முன்பதிவு'
    }
  },
  hi: {
    workspace: 'AGRONEX कार्यक्षेत्र',
    farmModules: 'फार्म मॉड्यूल',
    buyerModules: 'खरीदार मॉड्यूल',
    homepage: 'होमपेज',
    chat: 'चैट',
    notifications: 'सूचनाएं',
    modules: {
      dashboard: 'फार्म डैशबोर्ड',
      cropSelection: 'फसल चयन व विकास',
      cropDoctor: 'AI फसल डॉक्टर',
      agroAi: 'AGRI AI सहायक',
      schemes: 'सरकारी योजनाएं',
      profitCalc: 'लाभ और हानि',
      sprayAdvisor: 'स्प्रे और सिंचाई',
      intercropSim: 'अंतरफसल व जोखिम',
      farmerMarketplace: 'किसान मार्केटप्लेस',
      buyerDashboard: 'खरीदार डैशबोर्ड व AI खोज',
      buyerFarmers: 'किसान निर्देशिका',
      buyerBookings: 'प्री-बुकिंग और ऑर्डर'
    },
    marketplace: {
      farmerTitle: 'किसान मार्केटप्लेस और सीधा व्यापार',
      farmerDesc:
        'सत्यापित कृषि खरीदारों, राइस मिलों और निर्यातकों से सीधे जुड़ें। अपना लाइव स्टॉक और प्री-बुकिंग अनुरोध प्रबंधित करें।',
      discoverBuyers: 'खरीदार खोजें',
      liveFarmStock: 'लाइव फार्म स्टॉक',
      preBookingRequests: 'प्री-बुकिंग अनुरोध',
      viewProfile: 'प्रोफ़ाइल देखें',
      chatWithBuyer: 'खरीदार से चैट करें',
      addCropListing: 'फसल सूची जोड़ें',
      buyerModuleLabel: 'मॉड्यूल 10 • समर्पित B2B खरीदार डैशबोर्ड',
      buyerWelcomePrefix: 'स्वागत है,',
      buyerHeroDesc:
        'भारतीय किसानों से सीधे सत्यापित फसलें खरीदें। उपलब्ध कटाई स्टॉक और आगामी फसलों को खोजें, किसानों से चैट करें और सुरक्षित प्री-बुकिंग करें।',
      activeConversations: 'सक्रिय बातचीत',
      preBookedOrders: 'प्री-बुक्ड ऑर्डर',
      aiDiscoveryBadge: 'AI आधारित फसल खोज',
      buyerSearchTitle: 'सही किसान और कृषि उत्पाद खोजें',
      buyerSearchPlaceholder: 'धान, केला, नारियल, कपास, हल्दी या कोई भी कृषि उत्पाद खोजें...',
      sortLabel: 'क्रम:',
      trySearching: 'खोज कर देखें:',
      kpiAvailableStock: 'उपलब्ध स्टॉक',
      kpiFarmersOffering: 'किसान विक्रेता',
      kpiFutureHarvests: 'आगामी कटाई',
      kpiPreBookedOrders: 'प्री-बुक्ड ऑर्डर',
      kpiPendingEnquiries: 'लंबित पूछताछ',
      kpiActiveChats: 'सक्रिय चैट',
      tabAiResults: 'AI खोज परिणाम और बाज़ार',
      tabFarmerDirectory: 'किसान निर्देशिका',
      tabPreBookings: 'प्री-बुकिंग और ऑर्डर',
      harvestedAvailableHeading: '1. कटाई के बाद तुरंत उपलब्ध स्टॉक',
      futureHarvestHeading: '2. खड़ी फसलें — आगामी कटाई',
      availableNowLabel: 'अभी उपलब्ध',
      nextHarvestLabel: 'अगली कटाई',
      expectedPriceLabel: 'अपेक्षित मूल्य',
      viewFarmer: 'किसान देखें',
      chatWithFarmer: 'चैट करें',
      preBookProduct: 'उत्पाद प्री-बुक करें',
      preBookHarvest: 'फसल प्री-बुक करें'
    }
  },
  te: {
    workspace: 'AGRONEX వర్క్‌స్పేస్',
    farmModules: 'పొలం మాడ్యూల్స్',
    buyerModules: 'కొనుగోలుదారు మాడ్యూల్స్',
    homepage: 'హోమ్ పేజీ',
    chat: 'చాట్',
    notifications: 'నోటిఫికేషన్లు',
    modules: {
      dashboard: 'ఫార్మ్ డాష్‌బోర్డ్',
      cropSelection: 'పంట ఎంపిక & వృద్ధి',
      cropDoctor: 'AI పంట డాక్టర్',
      agroAi: 'AGRI AI సహాయకుడు',
      schemes: 'ప్రభుత్వ పథకాలు',
      profitCalc: 'లాభం & నష్టం',
      sprayAdvisor: 'స్ప్రే & నీటిపారుదల',
      intercropSim: 'అంతరపంట & రిస్క్',
      farmerMarketplace: 'రైతు మార్కెట్‌ప్లేస్',
      buyerDashboard: 'కొనుగోలుదారు డాష్‌బోర్డ్',
      buyerFarmers: 'రైతుల డైరెక్టరీ',
      buyerBookings: 'ప్రీ-బుకింగ్స్ & ఆర్డర్లు'
    },
    marketplace: {
      farmerTitle: 'రైతు మార్కెట్‌ప్లేస్ & ప్రత్యక్ష వ్యాపారం',
      farmerDesc:
        'ధృవీకరించబడిన వ్యవసాయ కొనుగోలుదారులు మరియు ఎగుమతిదారులతో నేరుగా కనెక్ట్ అవ్వండి.',
      discoverBuyers: 'కొనుగోలుదారులు',
      liveFarmStock: 'లైవ్ పంట స్టాక్',
      preBookingRequests: 'ప్రీ-బుకింగ్ అభ్యర్థనలు',
      viewProfile: 'ప్రొఫైల్ చూడండి',
      chatWithBuyer: 'చాట్ చేయండి',
      addCropListing: 'పంటను జోడించండి',
      buyerModuleLabel: 'మాడ్యూల్ 10 • B2B కొనుగోలుదారు డాష్‌బోర్డ్',
      buyerWelcomePrefix: 'స్వాగతం,',
      buyerHeroDesc:
        'భారతీయ రైతుల నుండి నేరుగా ధృవీకరించబడిన పంటలను కొనుగోలు చేయండి. అందుబాటులో ఉన్న స్టాక్ మరియు రాబోయే కోతలను శోధించి ప్రీ-బుక్ చేయండి.',
      activeConversations: 'చురుకైన సంభాషణలు',
      preBookedOrders: 'ప్రీ-బుక్డ్ ఆర్డర్లు',
      aiDiscoveryBadge: 'AI పంట శోధన',
      buyerSearchTitle: 'సరైన రైతులు మరియు వ్యవసాయ ఉత్పత్తులను కనుగొనండి',
      buyerSearchPlaceholder: 'వరి, అరటి, కొబ్బరి, పత్తి, పసుపు లేదా ఏదైనా వ్యవసాయ ఉత్పత్తిని శోధించండి...',
      sortLabel: 'క్రమం:',
      trySearching: 'ఇవి శోధించండి:',
      kpiAvailableStock: 'అందుబాటులో స్టాక్',
      kpiFarmersOffering: 'రైతులు',
      kpiFutureHarvests: 'రాబోయే కోతలు',
      kpiPreBookedOrders: 'ప్రీ-బుక్డ్ ఆర్డర్లు',
      kpiPendingEnquiries: 'పెండింగ్ విచారణలు',
      kpiActiveChats: 'చాట్లు',
      tabAiResults: 'AI శోధన ఫలితాలు',
      tabFarmerDirectory: 'రైతుల డైరెక్టరీ',
      tabPreBookings: 'ప్రీ-బుకింగ్స్ & ఆర్డర్లు',
      harvestedAvailableHeading: '1. ప్రస్తుతం కోత పూర్తయి అందుబాటులో ఉన్న స్టాక్',
      futureHarvestHeading: '2. పెరుగుతున్న పంటలు — రాబోయే కోత',
      availableNowLabel: 'ఇప్పుడు అందుబాటులో',
      nextHarvestLabel: 'తదుపరి కోత',
      expectedPriceLabel: 'ఆశించిన ధర',
      viewFarmer: 'రైతును చూడండి',
      chatWithFarmer: 'చాట్',
      preBookProduct: 'ప్రీ-బుక్ చేయండి',
      preBookHarvest: 'పంట ప్రీ-బుక్'
    }
  },
  kn: {
    workspace: 'AGRONEX ಕಾರ್ಯಕ್ಷೇತ್ರ',
    farmModules: 'ಕೃಷಿ ವಿಭಾಗಗಳು',
    buyerModules: 'ಖರೀದಿದಾರರ ವಿಭಾಗಗಳು',
    homepage: 'ಮುಖಪುಟ',
    chat: 'ಚಾಟ್',
    notifications: 'ಸೂಚನೆಗಳು',
    modules: {
      dashboard: 'ಫಾರ್ಮ್ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
      cropSelection: 'ಬೆಳೆ ಆಯ್ಕೆ & ಬೆಳವಣಿಗೆ',
      cropDoctor: 'AI ಬೆಳೆ ವೈದ್ಯರು',
      agroAi: 'AGRI AI ಸಹಾಯಕ',
      schemes: 'ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು',
      profitCalc: 'ಲಾಭ ಮತ್ತು ನಷ್ಟ',
      sprayAdvisor: 'ಸಿಂಪಡಣೆ ಮತ್ತು ನೀರಾವರಿ',
      intercropSim: 'ಅಂತರಬೆಳೆ ಮತ್ತು ಅಪಾಯ',
      farmerMarketplace: 'ರೈತ ಮಾರುಕಟ್ಟೆ',
      buyerDashboard: 'ಖರೀದಿದಾರರ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
      buyerFarmers: 'ರೈತರ ಪಟ್ಟಿ',
      buyerBookings: 'ಪ್ರೀ-ಬುಕಿಂಗ್ ಮತ್ತು ಆರ್ಡರ್‌ಗಳು'
    },
    marketplace: {
      farmerTitle: 'ರೈತ ಮಾರುಕಟ್ಟೆ ಮತ್ತು ನೇರ ವ್ಯಾಪಾರ',
      farmerDesc:
        'ಪರಿಶೀಲಿಸಿದ ಕೃಷಿ ಖರೀದಿದಾರರು ಮತ್ತು ರಫ್ತುದಾರರೊಂದಿಗೆ ನೇರವಾಗಿ ಸಂಪರ್ಕ ಸಾಧಿಸಿ.',
      discoverBuyers: 'ಖರೀದಿದಾರರು',
      liveFarmStock: 'ಲೈವ್ ಕೃಷಿ ದಾಸ್ತಾನು',
      preBookingRequests: 'ಪ್ರೀ-ಬುಕಿಂಗ್ ವಿನಂತಿಗಳು',
      viewProfile: 'ಪ್ರೊಫೈಲ್ ನೋಡಿ',
      chatWithBuyer: 'ಚಾಟ್ ಮಾಡಿ',
      addCropListing: 'ಬೆಳೆ ಸೇರಿಸಿ',
      buyerModuleLabel: 'ವಿಭಾಗ 10 • B2B ಖರೀದಿದಾರರ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
      buyerWelcomePrefix: 'ಸ್ವಾಗತ,',
      buyerHeroDesc:
        'ಭಾರತೀಯ ರೈತರಿಂದ ನೇರವಾಗಿ ಬೆಳೆಗಳನ್ನು ಖರೀದಿಸಿ. ಲಭ್ಯವಿರುವ ದಾಸ್ತಾನು ಮತ್ತು ಮುಂಬರುವ ಕೊಯ್ಲುಗಳನ್ನು ಹುಡುಕಿ ಪ್ರೀ-ಬುಕ್ ಮಾಡಿ.',
      activeConversations: 'ಸಕ್ರಿಯ ಸಂಭಾಷಣೆಗಳು',
      preBookedOrders: 'ಪ್ರೀ-ಬುಕ್ಡ್ ಆರ್ಡರ್‌ಗಳು',
      aiDiscoveryBadge: 'AI ಬೆಳೆ ಹುಡುಕಾಟ',
      buyerSearchTitle: 'ಸರಿಯಾದ ರೈತರು ಮತ್ತು ಕೃಷಿ ಉತ್ಪನ್ನಗಳನ್ನು ಹುಡುಕಿ',
      buyerSearchPlaceholder: 'ಭತ್ತ, ಬಾಳೆ, ತೆಂಗಿನಕಾಯಿ, ಹತ್ತಿ, ಅರಿಶಿನ ಅಥವಾ ಯಾವುದೇ ಬೆಳೆ ಹುಡುಕಿ...',
      sortLabel: 'ವಿಂಗಡಿಸಿ:',
      trySearching: 'ಹುಡುಕಿ ನೋಡಿ:',
      kpiAvailableStock: 'ಲಭ್ಯ ದಾಸ್ತಾನು',
      kpiFarmersOffering: 'ರೈತರು',
      kpiFutureHarvests: 'ಮುಂಬರುವ ಕೊಯ್ಲು',
      kpiPreBookedOrders: 'ಪ್ರೀ-ಬುಕ್ಡ್ ಆರ್ಡರ್‌ಗಳು',
      kpiPendingEnquiries: 'ಬಾಕಿ ವಿಚಾರಣೆಗಳು',
      kpiActiveChats: 'ಚಾಟ್‌ಗಳು',
      tabAiResults: 'AI ಹುಡುಕಾಟ ಫಲಿತಾಂಶಗಳು',
      tabFarmerDirectory: 'ರೈತರ ಪಟ್ಟಿ',
      tabPreBookings: 'ಪ್ರೀ-ಬುಕಿಂಗ್ ಮತ್ತು ಆರ್ಡರ್‌ಗಳು',
      harvestedAvailableHeading: '1. ಈಗಲೇ ಲಭ್ಯವಿರುವ ಕೊಯ್ಲು ಮಾಡಿದ ದಾಸ್ತಾನು',
      futureHarvestHeading: '2. ಬೆಳೆಯುತ್ತಿರುವ ಬೆಳೆಗಳು — ಮುಂಬರುವ ಕೊಯ್ಲು',
      availableNowLabel: 'ಈಗ ಲಭ್ಯ',
      nextHarvestLabel: 'ಮುಂದಿನ ಕೊಯ್ಲು',
      expectedPriceLabel: 'ನಿರೀಕ್ಷಿತ ಬೆಲೆ',
      viewFarmer: 'ರೈತರನ್ನು ನೋಡಿ',
      chatWithFarmer: 'ಚಾಟ್',
      preBookProduct: 'ಪ್ರೀ-ಬುಕ್ ಮಾಡಿ',
      preBookHarvest: 'ಕೊಯ್ಲು ಪ್ರೀ-ಬುಕ್'
    }
  },
  ml: {
    workspace: 'AGRONEX വർക്ക്‌സ്‌പേസ്',
    farmModules: 'കാർഷിക വിഭാഗങ്ങൾ',
    buyerModules: 'വാങ്ങുന്നവരുടെ വിഭാഗങ്ങൾ',
    homepage: 'ഹോംപേജ്',
    chat: 'ചാറ്റ്',
    notifications: 'അറിയിപ്പുകൾ',
    modules: {
      dashboard: 'ഫാം ഡാഷ്ബോർഡ്',
      cropSelection: 'വിള തിരഞ്ഞെടുക്കൽ',
      cropDoctor: 'AI വിള ഡോക്ടർ',
      agroAi: 'AGRI AI അസിസ്റ്റന്റ്',
      schemes: 'സർക്കാർ പദ്ധതികൾ',
      profitCalc: 'ലാഭവും നഷ്ടവും',
      sprayAdvisor: 'സ്പ്രേ & ജലസേചനം',
      intercropSim: 'ഇടവിള & റിസ്ക്',
      farmerMarketplace: 'കർഷക മാർക്കറ്റ്പ്ലേസ്',
      buyerDashboard: 'ബയർ ഡാഷ്ബോർഡ്',
      buyerFarmers: 'കർഷക ഡയറക്ടറി',
      buyerBookings: 'പ്രീ-ബുക്കിംഗുകൾ'
    },
    marketplace: {
      farmerTitle: 'കർഷക മാർക്കറ്റ്പ്ലേസ് & നേരിട്ടുള്ള വ്യാപാരം',
      farmerDesc:
        'പരിശോധിച്ച കാർഷിക വാങ്ങുന്നവരുമായി നേരിട്ട് ബന്ധപ്പെടുക.',
      discoverBuyers: 'വാങ്ങുന്നവർ',
      liveFarmStock: 'ലൈവ് ഫാം സ്റ്റോക്ക്',
      preBookingRequests: 'പ്രീ-ബുക്കിംഗ് അഭ്യർത്ഥനകൾ',
      viewProfile: 'പ്രൊഫൈൽ കാണുക',
      chatWithBuyer: 'ചാറ്റ് ചെയ്യുക',
      addCropListing: 'വിള ചേർക്കുക',
      buyerModuleLabel: 'മൊഡ്യൂൾ 10 • B2B ബയർ ഡാഷ്ബോർഡ്',
      buyerWelcomePrefix: 'സ്വാഗതം,',
      buyerHeroDesc:
        'ഇന്ത്യൻ കർഷകരിൽ നിന്ന് നേരിട്ട് വിളകൾ വാങ്ങുക. ലഭ്യമായ സ്റ്റോക്കും വരാനിരിക്കുന്ന വിളവെടുപ്പുകളും തിരഞ്ഞ് പ്രീ-ബുക്ക് ചെയ്യുക.',
      activeConversations: 'സജീവ ചാറ്റുകൾ',
      preBookedOrders: 'പ്രീ-ബുക്ക് ചെയ്ത ഓർഡറുകൾ',
      aiDiscoveryBadge: 'AI വിള തിരയൽ',
      buyerSearchTitle: 'ശരിയായ കർഷകരെയും കാർഷിക ഉൽപ്പന്നങ്ങളും കണ്ടെത്തുക',
      buyerSearchPlaceholder: 'നെല്ല്, വാഴ, തേങ്ങ, പരുത്തി, മഞ്ഞൾ എന്നിവ തിരയുക...',
      sortLabel: 'ക്രമം:',
      trySearching: 'ഇത് തിരയുക:',
      kpiAvailableStock: 'ലഭ്യമായ സ്റ്റോക്ക്',
      kpiFarmersOffering: 'കർഷകർ',
      kpiFutureHarvests: 'വരാനിരിക്കുന്ന വിളവ്',
      kpiPreBookedOrders: 'പ്രീ-ബുക്ക് ഓർഡറുകൾ',
      kpiPendingEnquiries: 'തീർപ്പാക്കാത്തവ',
      kpiActiveChats: 'ചാറ്റുകൾ',
      tabAiResults: 'AI തിരയൽ ഫലങ്ങൾ',
      tabFarmerDirectory: 'കർഷക ഡയറക്ടറി',
      tabPreBookings: 'പ്രീ-ബുക്കിംഗുകൾ',
      harvestedAvailableHeading: '1. ഇപ്പോൾ ലഭ്യമായ വിളവെടുത്ത സ്റ്റോക്ക്',
      futureHarvestHeading: '2. വളരുന്ന വിളകൾ — വരാനിരിക്കുന്ന വിളവെടുപ്പ്',
      availableNowLabel: 'ഇപ്പോൾ ലഭ്യം',
      nextHarvestLabel: 'അടുത്ത വിളവെടുപ്പ്',
      expectedPriceLabel: 'പ്രതീക്ഷിക്കുന്ന വില',
      viewFarmer: 'കർഷകനെ കാണുക',
      chatWithFarmer: 'ചാറ്റ്',
      preBookProduct: 'പ്രീ-ബുക്ക് ചെയ്യുക',
      preBookHarvest: 'വിളവ് പ്രീ-ബുക്ക്'
    }
  }
};

export function getUILabels(lang: Language): UILabels {
  return LABELS[lang] || LABELS.en;
}
