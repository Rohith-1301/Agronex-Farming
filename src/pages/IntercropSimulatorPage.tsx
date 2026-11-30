import React, { useState, useMemo } from 'react';
import { useFarmer } from '../context/FarmerContext';
import ModuleHeroBanner from '../components/ModuleHeroBanner';
import { getFieldCropImage } from '../utils/cropImages';
import {
  Sprout,
  ShieldAlert,
  TrendingUp,
  Layers,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  CloudRain,
  Sun,
  Bug,
  Coins,
  ArrowRight,
  ChevronRight,
  Leaf,
  Info,
  ShieldCheck
} from 'lucide-react';

type LongDurationCropKey = 'Sugarcane' | 'Banana' | 'Coconut' | 'Turmeric';
type RiskScenarioKey = 'normal' | 'drought' | 'flood' | 'pest' | 'price_drop';

interface IntercropOption {
  id: string;
  name: string;
  durationDays: number;
  spacingRule: string;
  synergyBenefit: string;
  extraCostPerAcre: number;
  bonusRevenuePerAcre: number;
  fertilizerSavingsPerAcre: number;
  droughtResilienceBoost: number; // % loss reduction
  floodResilienceBoost: number;
  pestResilienceBoost: number;
}

interface MainCropProfile {
  key: LongDurationCropKey;
  title: string;
  durationLabel: string;
  imageUrl: string;
  baseRevenuePerAcre: number;
  baseCostPerAcre: number;
  intercrops: IntercropOption[];
}

const LONG_DURATION_CROPS: Record<LongDurationCropKey, MainCropProfile> = {
  Sugarcane: {
    key: 'Sugarcane',
    title: 'Sugarcane (Co 86032)',
    durationLabel: '300 – 360 Days',
    imageUrl: '/crops/sugarcane.jpg',
    baseRevenuePerAcre: 145000,
    baseCostPerAcre: 58000,
    intercrops: [
      {
        id: 'sc_blackgram',
        name: 'Black Gram (VBN 8)',
        durationDays: 65,
        spacingRule: '2 rows between 150 cm wide sugarcane trenches',
        synergyBenefit: 'Fixes +25 kg/acre atmospheric Nitrogen & suppresses early weeds during cane formative phase.',
        extraCostPerAcre: 4200,
        bonusRevenuePerAcre: 22500,
        fertilizerSavingsPerAcre: 2400,
        droughtResilienceBoost: 14,
        floodResilienceBoost: 8,
        pestResilienceBoost: 12
      },
      {
        id: 'sc_soybean',
        name: 'Soybean / Green Gram',
        durationDays: 70,
        spacingRule: 'Paired rows on ridge shoulders at Day 1 of cane planting',
        synergyBenefit: 'Living soil mulch reduces soil evaporation by 22% and improves soil organic carbon.',
        extraCostPerAcre: 4500,
        bonusRevenuePerAcre: 21000,
        fertilizerSavingsPerAcre: 2100,
        droughtResilienceBoost: 16,
        floodResilienceBoost: 6,
        pestResilienceBoost: 10
      },
      {
        id: 'sc_onion',
        name: 'Small Onion / Coriander',
        durationDays: 55,
        spacingRule: 'Shallow bed strips between wide cane rows',
        synergyBenefit: 'Fast 55-day cash flow covers early cane weeding & fertigation labor expenses.',
        extraCostPerAcre: 7500,
        bonusRevenuePerAcre: 29500,
        fertilizerSavingsPerAcre: 800,
        droughtResilienceBoost: 8,
        floodResilienceBoost: 5,
        pestResilienceBoost: 14
      }
    ]
  },
  Banana: {
    key: 'Banana',
    title: 'Banana (Grand Naine)',
    durationLabel: '270 – 330 Days',
    imageUrl: '/crops/banana.jpg',
    baseRevenuePerAcre: 210000,
    baseCostPerAcre: 82000,
    intercrops: [
      {
        id: 'bn_marigold',
        name: 'African Marigold (Nematode Shield)',
        durationDays: 90,
        spacingRule: '1 row between 1.8m x 1.8m banana pits',
        synergyBenefit: 'Root exudates naturally suppress burrowing & root-knot nematodes + attracts pollinators.',
        extraCostPerAcre: 5500,
        bonusRevenuePerAcre: 27500,
        fertilizerSavingsPerAcre: 1800,
        droughtResilienceBoost: 10,
        floodResilienceBoost: 10,
        pestResilienceBoost: 24
      },
      {
        id: 'bn_turmeric',
        name: 'Erode Turmeric (Shade Intercrop)',
        durationDays: 220,
        spacingRule: 'Raised beds in inter-row corridors (Months 1–7)',
        synergyBenefit: 'Thrives under partial banana canopy shade and shares twin-drip fertigation lines.',
        extraCostPerAcre: 18000,
        bonusRevenuePerAcre: 56000,
        fertilizerSavingsPerAcre: 3200,
        droughtResilienceBoost: 12,
        floodResilienceBoost: 12,
        pestResilienceBoost: 15
      },
      {
        id: 'bn_cowpea',
        name: 'Vegetable Cowpea / Amaranthus',
        durationDays: 50,
        spacingRule: 'Broadcast/line-sown in basin alleys',
        synergyBenefit: 'Covers bare soil in first 60 days, preventing moisture evaporation and generating weekly cash.',
        extraCostPerAcre: 3200,
        bonusRevenuePerAcre: 17500,
        fertilizerSavingsPerAcre: 1900,
        droughtResilienceBoost: 13,
        floodResilienceBoost: 7,
        pestResilienceBoost: 11
      }
    ]
  },
  Coconut: {
    key: 'Coconut',
    title: 'Coconut (Perennial Tall/Hybrid)',
    durationLabel: 'Perennial (365+ Days)',
    imageUrl: '/crops/banana.jpg',
    baseRevenuePerAcre: 95000,
    baseCostPerAcre: 28000,
    intercrops: [
      {
        id: 'cn_cocoa',
        name: 'Cocoa (Multi-Tier Understory)',
        durationDays: 365,
        spacingRule: 'Single row at 3m spacing along coconut alley center',
        synergyBenefit: 'Utilizes 60% filtered sunlight; fallen cocoa leaves create thick natural humus mulch.',
        extraCostPerAcre: 12000,
        bonusRevenuePerAcre: 44000,
        fertilizerSavingsPerAcre: 3500,
        droughtResilienceBoost: 18,
        floodResilienceBoost: 14,
        pestResilienceBoost: 12
      },
      {
        id: 'cn_pineapple',
        name: 'Pineapple + Black Pepper',
        durationDays: 300,
        spacingRule: 'Twin-row pineapple beds + pepper vines trained on palm trunks',
        synergyBenefit: 'Maximizes vertical + ground space for 2.2x total land equivalent ratio (LER).',
        extraCostPerAcre: 16500,
        bonusRevenuePerAcre: 58000,
        fertilizerSavingsPerAcre: 2000,
        droughtResilienceBoost: 15,
        floodResilienceBoost: 10,
        pestResilienceBoost: 14
      }
    ]
  },
  Turmeric: {
    key: 'Turmeric',
    title: 'Erode Turmeric',
    durationLabel: '210 – 240 Days',
    imageUrl: '/crops/turmeric.jpg',
    baseRevenuePerAcre: 195000,
    baseCostPerAcre: 70000,
    intercrops: [
      {
        id: 'tm_onion',
        name: 'Small Onion / Fenugreek',
        durationDays: 55,
        spacingRule: 'Sown on raised bed edges before turmeric broad leaves close canopy',
        synergyBenefit: 'Quick harvest at Day 55 leaves zero competition during rhizome bulking.',
        extraCostPerAcre: 6500,
        bonusRevenuePerAcre: 26000,
        fertilizerSavingsPerAcre: 1200,
        droughtResilienceBoost: 10,
        floodResilienceBoost: 8,
        pestResilienceBoost: 12
      },
      {
        id: 'tm_castor',
        name: 'Castor / Maize Shade Border',
        durationDays: 140,
        spacingRule: '1 border row every 4.5 meters for afternoon sun-scorch protection',
        synergyBenefit: 'Reduces midday heat stress on tender turmeric leaves and acts as trap crop for Spodoptera.',
        extraCostPerAcre: 2800,
        bonusRevenuePerAcre: 14500,
        fertilizerSavingsPerAcre: 1000,
        droughtResilienceBoost: 16,
        floodResilienceBoost: 6,
        pestResilienceBoost: 20
      }
    ]
  }
};

const SCENARIOS: {
  id: RiskScenarioKey;
  label: string;
  icon: any;
  monoYieldLossPct: number;
  priceImpactPct: number;
  summary: string;
}[] = [
  {
    id: 'normal',
    label: 'Normal Season',
    icon: Sun,
    monoYieldLossPct: 0,
    priceImpactPct: 0,
    summary: 'Ideal monsoon distribution and stable APMC Mandi prices.'
  },
  {
    id: 'drought',
    label: 'Drought (-40% Rain)',
    icon: AlertTriangle,
    monoYieldLossPct: 34,
    priceImpactPct: 5,
    summary: 'Severe soil moisture deficit slows main crop growth; living intercrop mulch retains moisture.'
  },
  {
    id: 'flood',
    label: 'Cyclone / Flood',
    icon: CloudRain,
    monoYieldLossPct: 38,
    priceImpactPct: 0,
    summary: 'Heavy waterlogging damages main crop; early-harvested intercrops already secured partial income.'
  },
  {
    id: 'pest',
    label: 'Pest / Disease Outbreak',
    icon: Bug,
    monoYieldLossPct: 30,
    priceImpactPct: 0,
    summary: 'Monocrop pest spread is rapid; trap/repellent intercrops break pest life cycle.'
  },
  {
    id: 'price_drop',
    label: 'Mandi Price Crash (-20%)',
    icon: Coins,
    monoYieldLossPct: 0,
    priceImpactPct: -22,
    summary: 'Oversupply drops primary crop price by 22%; secondary intercrop diversifies cash revenue.'
  }
];

export default function IntercropSimulatorPage() {
  const { fields } = useFarmer();

  const [selectedCropKey, setSelectedCropKey] = useState<LongDurationCropKey>('Sugarcane');
  const [selectedIntercropId, setSelectedIntercropId] = useState<string>('sc_blackgram');
  const [scenario, setScenario] = useState<RiskScenarioKey>('drought');
  const [acres, setAcres] = useState<number>(1.5);
  const [stressIntensity, setStressIntensity] = useState<number>(100); // 50% to 150%
  const [shortCropWarningField, setShortCropWarningField] = useState<string | null>(null);

  const mainProfile = LONG_DURATION_CROPS[selectedCropKey];
  const activeIntercrop =
    mainProfile.intercrops.find((i) => i.id === selectedIntercropId) || mainProfile.intercrops[0];
  const activeScenario = SCENARIOS.find((s) => s.id === scenario) || SCENARIOS[0];

  const handleSelectCropKey = (key: LongDurationCropKey) => {
    setSelectedCropKey(key);
    setSelectedIntercropId(LONG_DURATION_CROPS[key].intercrops[0].id);
    setShortCropWarningField(null);
  };

  // Handle clicking any of the farmer's fields
  const handleFieldClick = (fieldCrop: string, fieldName: string, fieldAcres: number) => {
    const c = fieldCrop.toLowerCase();
    if (c.includes('sugar') || c.includes('cane')) {
      setAcres(fieldAcres);
      handleSelectCropKey('Sugarcane');
    } else if (c.includes('banana')) {
      setAcres(fieldAcres);
      handleSelectCropKey('Banana');
    } else if (c.includes('turmeric')) {
      setAcres(fieldAcres);
      handleSelectCropKey('Turmeric');
    } else if (c.includes('coconut')) {
      setAcres(fieldAcres);
      handleSelectCropKey('Coconut');
    } else {
      setShortCropWarningField(
        `${fieldName} (${fieldCrop}) is a short-duration dense crop. Intercropping is ONLY recommended for long-duration wide-spaced crops like Sugarcane, Banana, Coconut, or Turmeric.`
      );
    }
  };

  // Financial & Risk Simulation Math
  const sim = useMemo(() => {
    const intensityFactor = stressIntensity / 100;
    const rawLossPct = Math.min(75, activeScenario.monoYieldLossPct * intensityFactor);
    const priceFactor = 1 + (activeScenario.priceImpactPct * intensityFactor) / 100;

    // Monocrop outcome
    const monoGross = Math.round(
      mainProfile.baseRevenuePerAcre * acres * (1 - rawLossPct / 100) * priceFactor
    );
    const monoCost = Math.round(mainProfile.baseCostPerAcre * acres);
    const monoNet = monoGross - monoCost;

    // Intercrop resilience boost
    let resilienceBoost = 0;
    if (scenario === 'drought') resilienceBoost = activeIntercrop.droughtResilienceBoost;
    else if (scenario === 'flood') resilienceBoost = activeIntercrop.floodResilienceBoost;
    else if (scenario === 'pest') resilienceBoost = activeIntercrop.pestResilienceBoost;

    const bufferedMainLossPct = Math.max(0, rawLossPct - resilienceBoost);
    const interMainGross = Math.round(
      mainProfile.baseRevenuePerAcre * acres * (1 - bufferedMainLossPct / 100) * priceFactor
    );

    // Bonus intercrop revenue (only slightly affected by stress if short-cycle)
    const interBonusLossFactor = scenario === 'normal' ? 1 : scenario === 'price_drop' ? 0.92 : 0.85;
    const bonusRevenue = Math.round(activeIntercrop.bonusRevenuePerAcre * acres * interBonusLossFactor);
    const fertSavings = Math.round(activeIntercrop.fertilizerSavingsPerAcre * acres);
    const totalCost = monoCost + Math.round(activeIntercrop.extraCostPerAcre * acres) - fertSavings;
    const interNet = interMainGross + bonusRevenue - totalCost;

    const extraProfitProtected = interNet - monoNet;
    const resilienceScore =
      scenario === 'normal'
        ? 95
        : Math.min(96, Math.round(62 + resilienceBoost * 1.4));

    return {
      monoGross,
      monoCost,
      monoNet,
      rawLossPct: Math.round(rawLossPct),
      bufferedMainLossPct: Math.round(bufferedMainLossPct),
      bonusRevenue,
      fertSavings,
      totalCost,
      interNet,
      extraProfitProtected,
      resilienceScore
    };
  }, [mainProfile, activeIntercrop, activeScenario, scenario, acres, stressIntensity]);

  return (
    <div className="relative min-h-screen bg-[#F3F1E7] text-[#1A3325] pb-20 overflow-hidden">
      {/* Clear HD Realistic Sunlit Farm & Drone Background (User Provided) */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <img
          src="/intercrop-bg.jpg"
          alt="Sunlit Indian agricultural fields with spraying drone"
          className="w-full h-full object-cover object-center opacity-100"
        />
        <div className="absolute inset-0 bg-[#F3F1E7]/30" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 space-y-6">
        {/* 1. HEADER */}
        <ModuleHeroBanner
          moduleNumber={8}
          moduleLabel="Module 8 • AI Intercropping & What-If Risk Simulator"
          title="Long-Duration Intercropping & Risk Lab"
          description="Exclusively recommends compatible intercrops for long-duration crops (Sugarcane, Banana, Coconut, Turmeric) and simulates net farm profit under drought, flood, pest, or market-crash scenarios."
          imageUrl="/agronex-hero-backdrop-2k.jpg"
          imageAlt="Indian farmer and agricultural drone over sunlit green fields"
          imagePositionClass="object-[82%_14%]"
        >
          <a
            href="#intercrop-lab"
            className="px-5 py-2.5 rounded-full bg-[#244C38] hover:bg-[#397B50] text-white font-bold text-xs inline-flex items-center gap-2 shadow-sm transition cursor-pointer"
          >
            <span>Explore Now</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </ModuleHeroBanner>

        {/* 2. YOUR FARM FIELDS FILTER (Shows Long-Duration Eligible vs Short-Duration Monocrop) */}
        <div id="intercrop-lab" className="space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs bg-white/85 backdrop-blur-sm px-4 py-2.5 rounded-2xl border border-[#D4DFCD]">
            <span className="font-black text-[#1A3325] uppercase tracking-wider flex items-center gap-2">
              <Leaf className="w-4 h-4 text-[#397B50]" />
              <span>Select From Your Farm Plots or Long-Duration Crops:</span>
            </span>
            <span className="text-[#59665D] italic">
              Only wide-spaced long-duration crops qualify for intercropping
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {fields.map((f) => {
              const c = f.currentCrop.toLowerCase();
              const isLongDuration =
                c.includes('sugar') || c.includes('banana') || c.includes('turmeric') || c.includes('coconut');
              return (
                <button
                  key={f.id}
                  onClick={() => handleFieldClick(f.currentCrop, f.name, f.areaAcres)}
                  className={`p-2.5 rounded-2xl border text-left transition flex items-center gap-3 cursor-pointer bg-white/95 shadow-xs hover:shadow-md ${
                    isLongDuration
                      ? 'border-[#8EAD83] hover:border-[#244C38]'
                      : 'border-[#D4DFCD] hover:border-[#8EAD83]'
                  }`}
                >
                  <div className="w-16 h-14 rounded-xl overflow-hidden shrink-0 border border-[#D4DFCD]">
                    <img
                      src={getFieldCropImage(f.currentCrop)}
                      alt={f.currentCrop}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-xs font-black text-[#1A3325] truncate">{f.name}</span>
                      {isLongDuration && (
                        <span className="text-[9px] font-black px-2 py-0.5 rounded-full uppercase bg-[#E5EDE0] text-[#244C38] border border-[#C6D6BE] shrink-0">
                          Eligible
                        </span>
                      )}
                    </div>
                    <div className="text-[11px] text-[#344A3D] font-medium truncate">{f.currentCrop}</div>
                    <div className="text-[10px] text-[#59665D]">{f.areaAcres} Acres</div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#68766C] shrink-0" />
                </button>
              );
            })}
          </div>

          {shortCropWarningField && (
            <div className="p-4 rounded-2xl bg-[#FFF8E7] border border-[#D5A64A] text-xs text-[#5C4115] flex items-center justify-between gap-4 animate-fadeIn">
              <div className="flex items-start gap-2.5">
                <Info className="w-4 h-4 text-[#D5A64A] shrink-0 mt-0.5" />
                <span>{shortCropWarningField}</span>
              </div>
              <button
                onClick={() => handleSelectCropKey('Sugarcane')}
                className="px-3 py-1.5 rounded-xl bg-[#244C38] hover:bg-[#397B50] text-white font-bold text-[11px] shrink-0 cursor-pointer"
              >
                Switch to Sugarcane ➔
              </button>
            </div>
          )}
        </div>

        {/* 3. LONG-DURATION BASE CROP TABS */}
        <div className="flex flex-wrap items-center gap-2.5">
          {(Object.keys(LONG_DURATION_CROPS) as LongDurationCropKey[]).map((key) => (
            <button
              key={key}
              onClick={() => handleSelectCropKey(key)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition flex items-center gap-2 cursor-pointer border shadow-xs ${
                selectedCropKey === key
                  ? 'bg-[#244C38] text-white border-[#244C38] shadow-sm'
                  : 'bg-white/95 text-[#244C38] border-[#D4DFCD] hover:border-[#8EAD83]'
              }`}
            >
              <Sprout className={`w-3.5 h-3.5 ${selectedCropKey === key ? 'text-[#D5A64A]' : 'text-[#397B50]'}`} />
              <span>{LONG_DURATION_CROPS[key].title}</span>
              <span className="text-[10px] opacity-90 font-semibold">
                ({LONG_DURATION_CROPS[key].durationLabel})
              </span>
            </button>
          ))}
        </div>

        {/* 4. MAIN SIMULATOR WORKSPACE */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* LEFT: Compatible Intercrops + Stress Scenario Controls */}
          <div className="lg:col-span-5 space-y-5">
            {/* Compatible Intercrops List */}
            <div className="bg-white/95 border border-[#C6D6BE] rounded-3xl p-5 sm:p-6 space-y-4 shadow-card">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-black text-[#1A3325] uppercase tracking-wider flex items-center gap-1.5">
                  <TrendingUp className="w-4 h-4 text-[#397B50]" />
                  <span>AI Compatible Intercrops for {selectedCropKey}</span>
                </h3>
                <span className="text-[11px] text-[#59665D] font-semibold">
                  {mainProfile.intercrops.length} Verified Matches
                </span>
              </div>

              <div className="space-y-3">
                {mainProfile.intercrops.map((ic) => {
                  const isActive = ic.id === activeIntercrop.id;
                  return (
                    <button
                      key={ic.id}
                      onClick={() => setSelectedIntercropId(ic.id)}
                      className={`w-full p-3.5 rounded-2xl border text-left transition flex items-start gap-3.5 cursor-pointer ${
                        isActive
                          ? 'bg-[#E5EDE0]/75 border-[#397B50] shadow-sm ring-1 ring-[#397B50]/20'
                          : 'bg-[#F8FAF6] border-[#D4DFCD] hover:bg-[#E5EDE0]/40'
                      }`}
                    >
                      <div className="w-20 h-20 rounded-xl overflow-hidden border border-[#C6D6BE] shrink-0">
                        <img
                          src={
                            ic.name.toLowerCase().includes('gram') ||
                            ic.name.toLowerCase().includes('soy') ||
                            ic.name.toLowerCase().includes('cowpea')
                              ? '/crops/groundnut.jpg'
                              : ic.name.toLowerCase().includes('onion') ||
                                ic.name.toLowerCase().includes('marigold')
                              ? '/crops/turmeric.jpg'
                              : ic.name.toLowerCase().includes('maize')
                              ? '/crops/maize.jpg'
                              : mainProfile.imageUrl
                          }
                          alt={ic.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0 space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-black text-[#1A3325] truncate">{ic.name}</span>
                          <span className="px-2 py-0.5 rounded-full bg-[#D9EAD3] text-[#244C38] text-[10px] font-bold shrink-0">
                            +{ic.durationDays} Days
                          </span>
                        </div>
                        <p className="text-[11px] text-[#344A3D] leading-relaxed">
                          {ic.synergyBenefit}
                        </p>
                        <div className="flex items-center justify-between text-[10px] text-[#59665D] pt-1 border-t border-[#D4DFCD]">
                          <span className="truncate pr-2">Spacing: {ic.spacingRule}</span>
                          <strong className="text-[#244C38] shrink-0">
                            +₹{ic.bonusRevenuePerAcre.toLocaleString('en-IN')}/ac
                          </strong>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* What-If Stress Scenario Selector */}
            <div className="bg-white/95 border border-[#C6D6BE] rounded-3xl p-5 sm:p-6 space-y-4 shadow-card">
              <h3 className="text-xs font-black text-[#1A3325] uppercase tracking-wider">
                2. "What-If" Climate & Market Stress Scenario
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {SCENARIOS.map((sc) => {
                  const Icon = sc.icon;
                  const active = sc.id === scenario;
                  return (
                    <button
                      key={sc.id}
                      onClick={() => setScenario(sc.id)}
                      className={`p-3 rounded-2xl border text-left text-xs font-bold flex items-center gap-2 transition cursor-pointer ${
                        active
                          ? 'bg-[#244C38] border-[#244C38] text-white shadow-sm'
                          : 'bg-[#F8FAF6] border-[#D4DFCD] text-[#344A3D] hover:bg-[#E5EDE0]/50'
                      }`}
                    >
                      <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-[#D5A64A]' : 'text-[#397B50]'}`} />
                      <span>{sc.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2 border-t border-[#D4DFCD] text-xs">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-[#344A3D] font-bold">Plot Area</span>
                    <span className="font-mono font-black text-[#244C38]">{acres} Acres</span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="10"
                    step="0.5"
                    value={acres}
                    onChange={(e) => setAcres(Number(e.target.value))}
                    className="w-full accent-[#244C38] cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-[#344A3D] font-bold">Stress Severity</span>
                    <span className="font-mono font-black text-[#8A6748]">{stressIntensity}%</span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="150"
                    step="10"
                    value={stressIntensity}
                    onChange={(e) => setStressIntensity(Number(e.target.value))}
                    className="w-full accent-[#D5A64A] cursor-pointer"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Simulation Results & Monocrop vs Intercrop Financial Comparison */}
          <div className="lg:col-span-7 space-y-6">
            {/* Hero Outcome Banner */}
            <div className="bg-white/95 border border-[#C6D6BE] rounded-3xl p-6 sm:p-7 shadow-card space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#D4DFCD] pb-5">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#397B50] font-bold">
                    Simulation Result • {acres} Acres ({selectedCropKey} + {activeIntercrop.name})
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-[#1A3325] mt-1">
                    + ₹{sim.extraProfitProtected.toLocaleString('en-IN')} Extra Profit Protected
                  </h2>
                  <p className="text-xs text-[#59665D] mt-1">{activeScenario.summary}</p>
                </div>

                <div className="bg-[#E5EDE0]/85 border border-[#C6D6BE] px-5 py-3 rounded-2xl text-center shrink-0">
                  <span className="text-[10px] text-[#244C38] uppercase font-black tracking-wider block">
                    Resilience Score
                  </span>
                  <div className="flex items-center justify-center gap-1.5 mt-0.5">
                    <Leaf className="w-4 h-4 text-[#397B50]" />
                    <span className="text-2xl font-black text-[#244C38]">{sim.resilienceScore}%</span>
                  </div>
                </div>
              </div>

              {/* Side-by-Side Comparison Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Monocrop Outcome */}
                <div className="bg-[#F8FAF6] border border-rose-200 rounded-2xl p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-[#B42318] uppercase">
                      Sole {selectedCropKey} (Monocrop)
                    </span>
                    {sim.rawLossPct > 0 && (
                      <span className="px-2 py-0.5 rounded bg-rose-100 text-[#B42318] text-[10px] font-bold">
                        -{sim.rawLossPct}% Stress Loss
                      </span>
                    )}
                  </div>

                  <div>
                    <span className="text-[10px] text-[#68766C] block">Projected Net Profit</span>
                    <span className="text-2xl font-black text-[#244C38]">
                      ₹{sim.monoNet.toLocaleString('en-IN')}
                    </span>
                  </div>

                  <div className="text-[11px] text-[#344A3D] space-y-1 pt-2 border-t border-[#D4DFCD]">
                    <div className="flex justify-between">
                      <span>Main Crop Revenue:</span>
                      <strong>₹{sim.monoGross.toLocaleString('en-IN')}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span>Cultivation Cost:</span>
                      <strong>-₹{sim.monoCost.toLocaleString('en-IN')}</strong>
                    </div>
                    <div className="flex justify-between text-rose-300">
                      <span>Bonus Intercrop Income:</span>
                      <strong>₹0</strong>
                    </div>
                  </div>
                </div>

                {/* AI Intercrop Outcome */}
                <div className="bg-[#E5EDE0] border border-[#397B50]/40 rounded-2xl p-5 space-y-3 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-[#244C38] uppercase">
                      AI Intercropping Plan
                    </span>
                    <span className="px-2 py-0.5 rounded bg-[#244C38] text-white text-[10px] font-bold">
                      Dual Income
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] text-[#59665D] font-bold block">Combined Net Profit</span>
                    <span className="text-2xl font-black text-[#244C38]">
                      ₹{sim.interNet.toLocaleString('en-IN')}
                    </span>
                  </div>

                  <div className="text-[11px] text-[#1A3325] space-y-1 pt-2 border-t border-[#C6D6BE]">
                    <div className="flex justify-between">
                      <span>Buffered {selectedCropKey} Loss:</span>
                      <strong className="text-[#244C38]">
                        {sim.bufferedMainLossPct}% (vs {sim.rawLossPct}%)
                      </strong>
                    </div>
                    <div className="flex justify-between text-lime-300">
                      <span>Bonus {activeIntercrop.name.split(' ')[0]} Revenue:</span>
                      <strong>+₹{sim.bonusRevenue.toLocaleString('en-IN')}</strong>
                    </div>
                    <div className="flex justify-between text-[#244C38]">
                      <span>Fertilizer / Input Savings:</span>
                      <strong>+₹{sim.fertSavings.toLocaleString('en-IN')}</strong>
                    </div>
                  </div>
                </div>
              </div>

              {/* Visual Profit Comparison Bars */}
              <div className="bg-[#F3F1E7] border border-[#D4DFCD] rounded-2xl p-4 space-y-3">
                <div className="text-xs font-bold text-[#244C38]">Net Profit Comparison ({acres} Acres)</div>
                <div className="space-y-2.5 text-xs">
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-[#344A3D]">Monocrop Net</span>
                      <span className="font-mono font-bold text-[#244C38]">
                        ₹{sim.monoNet.toLocaleString('en-IN')}
                      </span>
                    </div>
                    <div className="w-full h-3 rounded-full bg-[#E5EDE0]/70 overflow-hidden">
                      <div
                        className="h-full bg-rose-400/80 rounded-full transition-all duration-500"
                        style={{
                          width: `${Math.max(8, Math.min(100, Math.round((sim.monoNet / Math.max(1, sim.interNet)) * 100)))}%`
                        }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-[#244C38] font-bold">AI Intercropping Net</span>
                      <span className="font-mono font-black text-[#244C38]">
                        ₹{sim.interNet.toLocaleString('en-IN')}
                      </span>
                    </div>
                    <div className="w-full h-3 rounded-full bg-[#E5EDE0]/70 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-emerald-500 to-lime-400 rounded-full transition-all duration-500"
                        style={{ width: '100%' }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* AI Agronomic Survival & Spacing Protocol */}
              <div className="bg-[#E5EDE0] border border-[#C6D6BE] rounded-2xl p-4 flex items-start gap-3 text-xs text-[#1A3325]">
                <ShieldCheck className="w-5 h-5 text-[#397B50] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#244C38] block mb-0.5">
                    AI Intercropping Execution Guide
                  </strong>
                  <span>
                    Plant <strong>{activeIntercrop.name}</strong> using{' '}
                    <strong>{activeIntercrop.spacingRule}</strong>. {activeIntercrop.synergyBenefit}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
