import { getFieldCropImage } from '../utils/cropImages';
import React, { useState } from 'react';
import { useFarmer } from '../context/FarmerContext';
import { FieldRecord, SoilType, IrrigationType, WaterAvailability, GrowthStageName } from '../types';
import {
  User,
  MapPin,
  Phone,
  Mail,
  Award,
  Layers,
  Sprout,
  Plus,
  Edit2,
  Trash2,
  Droplets,
  Calendar,
  AlertCircle,
  TrendingUp,
  Activity,
  CheckCircle2,
  X,
  Compass,
  FileText,
  Clock,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  CloudSun,
  Thermometer,
  Wind
} from 'lucide-react';

interface DashboardPageProps {
  onNavigate: (tab: string) => void;
}

export default function DashboardPage({ onNavigate }: DashboardPageProps) {
  const {
    profile,
    updateProfile,
    fields,
    addField,
    updateField,
    deleteField,
    selectedFieldId,
    setSelectedFieldId,
    notifications,
    completeNotification,
    snoozeNotification
  } = useFarmer();

  // Modals state
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [fieldModalOpen, setFieldModalOpen] = useState(false);
  const [fieldDetailsModal, setFieldDetailsModal] = useState<FieldRecord | null>(null);
  const [editingFieldId, setEditingFieldId] = useState<string | null>(null);

  // Field Form State (for Add / Edit)
  const [fieldName, setFieldName] = useState('');
  const [fieldAreaAcres, setFieldAreaAcres] = useState(2.0);
  const [fieldSoilType, setFieldSoilType] = useState<SoilType>('Clay Loam');
  const [fieldSoilPh, setFieldSoilPh] = useState(6.8);
  const [fieldFertility, setFieldFertility] = useState<'High' | 'Medium' | 'Low'>('High');
  const [fieldN, setFieldN] = useState(115);
  const [fieldP, setFieldP] = useState(48);
  const [fieldK, setFieldK] = useState(165);
  const [fieldWaterCapacity, setFieldWaterCapacity] = useState<'High' | 'Moderate' | 'Low'>('High');
  const [fieldIrrigation, setFieldIrrigation] = useState<IrrigationType>('Canal / Sluice');
  const [fieldWaterAvail, setFieldWaterAvail] = useState<WaterAvailability>('Abundant (Year-round)');
  const [fieldLocation, setFieldLocation] = useState('Survey Plot 142/3');
  const [fieldPrevCrop, setFieldPrevCrop] = useState('Black Gram');
  const [fieldCurrCrop, setFieldCurrCrop] = useState('Paddy');
  const [fieldCropVariety, setFieldCropVariety] = useState('CR 1009 Sub 1');
  const [fieldSowingDate, setFieldSowingDate] = useState('2026-09-20');
  const [fieldGrowthStage, setFieldGrowthStage] = useState<GrowthStageName>('Tillering');

  // Profile Form State
  const [profName, setProfName] = useState(profile.name);
  const [profPhone, setProfPhone] = useState(profile.phone);
  const [profVillage, setProfVillage] = useState(profile.village);
  const [profDistrict, setProfDistrict] = useState(profile.district);
  const [profState, setProfState] = useState(profile.state);
  const [profExp, setProfExp] = useState(profile.farmingExperienceYears);

  // Open Add Field Modal
  const handleOpenAddField = () => {
    setEditingFieldId(null);
    setFieldName(`Field ${fields.length + 1} – Samba Plot`);
    setFieldAreaAcres(2.0);
    setFieldSoilType('Clay Loam');
    setFieldSoilPh(6.8);
    setFieldFertility('High');
    setFieldN(110);
    setFieldP(45);
    setFieldK(160);
    setFieldWaterCapacity('High');
    setFieldIrrigation('Canal / Sluice');
    setFieldWaterAvail('Abundant (Year-round)');
    setFieldLocation(`Survey 14${fields.length + 2}/1`);
    setFieldPrevCrop('Pulses');
    setFieldCurrCrop('Paddy');
    setFieldCropVariety('CO 51');
    setFieldSowingDate('2026-10-01');
    setFieldGrowthStage('Seedling Stage');
    setFieldModalOpen(true);
  };

  // Open Edit Field Modal
  const handleOpenEditField = (f: FieldRecord) => {
    setEditingFieldId(f.id);
    setFieldName(f.name);
    setFieldAreaAcres(f.areaAcres);
    setFieldSoilType(f.soilType);
    setFieldSoilPh(f.soilPh);
    setFieldFertility(f.fertilityLevel);
    setFieldN(f.nitrogenKgHa);
    setFieldP(f.phosphorusKgHa);
    setFieldK(f.potassiumKgHa);
    setFieldWaterCapacity(f.waterHoldingCapacity);
    setFieldIrrigation(f.irrigationType);
    setFieldWaterAvail(f.waterAvailability);
    setFieldLocation(f.location);
    setFieldPrevCrop(f.previousCrop);
    setFieldCurrCrop(f.currentCrop);
    setFieldCropVariety(f.cropVariety);
    setFieldSowingDate(f.sowingDate);
    setFieldGrowthStage(f.growthStage);
    setFieldModalOpen(true);
  };

  // Save Field Form
  const handleSaveField = () => {
    const areaHectares = parseFloat((fieldAreaAcres * 0.404686).toFixed(2));
    const payload = {
      name: fieldName,
      fieldNumber: editingFieldId
        ? (fields.find((f) => f.id === editingFieldId)?.fieldNumber || fields.length)
        : fields.length + 1,
      areaAcres: fieldAreaAcres,
      areaHectares,
      soilType: fieldSoilType,
      soilPh: fieldSoilPh,
      fertilityLevel: fieldFertility,
      nitrogenKgHa: fieldN,
      phosphorusKgHa: fieldP,
      potassiumKgHa: fieldK,
      waterHoldingCapacity: fieldWaterCapacity,
      irrigationType: fieldIrrigation,
      waterAvailability: fieldWaterAvail,
      location: fieldLocation,
      previousCrop: fieldPrevCrop,
      currentCrop: fieldCurrCrop,
      cropVariety: fieldCropVariety,
      sowingDate: fieldSowingDate,
      growthStage: fieldGrowthStage,
      daysAfterSowing: 45,
      expectedHarvestDate: '2027-02-15',
      healthScore: 92,
      soilMoisturePercent: 72,
      lastIrrigationDate: '2026-11-18',
      nextIrrigationDate: '2026-11-22',
      estimatedYieldQuintals: Math.round(24 * fieldAreaAcres),
      estimatedRevenue: Math.round(24 * fieldAreaAcres * 2300)
    };

    if (editingFieldId) {
      updateField(editingFieldId, payload);
    } else {
      addField(payload);
    }
    setFieldModalOpen(false);
  };

  // Save Profile Form
  const handleSaveProfile = () => {
    updateProfile({
      name: profName,
      phone: profPhone,
      village: profVillage,
      district: profDistrict,
      state: profState,
      farmingExperienceYears: profExp
    });
    setProfileModalOpen(false);
  };

  // Calculations
  const totalRevenue = fields.reduce((sum, f) => sum + f.estimatedRevenue, 0);
  const activeReminders = notifications.filter((n) => n.status === 'active');

  return (
    <div className="min-h-screen bg-[#F3F1E7] text-[#1A3325] pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* 1. Welcome Header & Module Badge */}
        <div className="bg-white border border-[#D4DFCD] rounded-3xl p-6 sm:p-7 shadow-card flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 flex-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E5EDE0] border border-[#C6D6BE] text-[#244C38] text-xs font-bold tracking-wide uppercase">
              <span className="w-4 h-4 rounded-full bg-[#244C38] text-white flex items-center justify-center font-mono text-[10px]">
                1
              </span>
              <span>Module 1 • Farmer Profile & Smart Farm Dashboard</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-black text-[#244C38] tracking-tight">
              Welcome back, {profile.name.split(' ')[0]}!
            </h1>
            <p className="text-sm text-[#59665D] max-w-2xl">
              Live telemetry, individual multi-field agronomic records, crop growth tracking, and smart reminders for your {profile.totalLandAreaAcres} acres in {profile.district}.
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <button
                onClick={() => onNavigate('spray-advisor')}
                className="px-4 py-2.5 rounded-xl bg-[#E5EDE0] hover:bg-[#d7e5cf] border border-[#C6D6BE] text-[#244C38] font-bold text-xs transition flex items-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[#397B50]" />
                <span>Spray & Irrigate AI</span>
              </button>
              <button
                onClick={handleOpenAddField}
                className="px-5 py-2.5 rounded-xl bg-[#244C38] hover:bg-[#397B50] text-white font-bold text-xs transition flex items-center gap-2 shadow-sm cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add New Field</span>
              </button>
            </div>
          </div>

          <div className="w-full lg:w-72 xl:w-80 h-36 sm:h-40 rounded-2xl overflow-hidden border border-[#C6D6BE] shadow-sm shrink-0">
            <img
              src="/dashboard-bg.jpg"
              alt="Lush Indian agricultural fields"
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>

      {/* 2. Farmer Profile Card & Key Farm Telemetry Bento */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Farmer Profile Card (5 cols - Deep Forest Green Anchor Panel) */}
        <div className="lg:col-span-5 bg-[#244C38] text-white rounded-3xl p-6 shadow-card relative overflow-hidden flex flex-col justify-between space-y-5 border border-[#397B50]/50">
          <div className="space-y-4">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-[#D5A64A] p-0.5 shadow-md shrink-0">
                  <div className="w-full h-full bg-[#1C3D2D] rounded-[14px] flex items-center justify-center text-[#D5A64A] text-2xl font-black">
                    {profile.name.charAt(0)}
                  </div>
                </div>
                <div>
                  <h2 className="text-xl font-black text-white">{profile.name}</h2>
                  <p className="text-xs text-[#E5EDE0] font-semibold mt-0.5">
                    {profile.tamilName}
                  </p>
                  <div className="inline-flex items-center gap-1.5 text-[10px] font-mono text-[#E5EDE0] bg-black/25 px-2.5 py-0.5 rounded-md mt-1 border border-[#D4DFCD]">
                    <span>Kisan ID: {profile.kisanId}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setProfileModalOpen(true)}
                className="p-2 rounded-xl bg-[#E5EDE0]/70 hover:bg-white/20 text-white transition cursor-pointer"
                title="Edit Farmer Profile"
              >
                <Edit2 className="w-4 h-4" />
              </button>
            </div>

            {/* Profile Meta Info */}
            <div className="grid grid-cols-2 gap-3 text-xs pt-1">
              <div className="bg-[#1C3D2D] rounded-2xl p-3 border border-[#D4DFCD]">
                <div className="text-[10px] text-[#8EAD83] font-bold uppercase tracking-wider flex items-center gap-1.5 mb-1">
                  <MapPin className="w-3 h-3 text-[#D5A64A]" />
                  <span>Location</span>
                </div>
                <div className="text-white font-bold">{profile.village}</div>
                <div className="text-[#E5EDE0]/80 text-[11px]">{profile.district}, {profile.state}</div>
              </div>

              <div className="bg-[#1C3D2D] rounded-2xl p-3 border border-[#D4DFCD]">
                <div className="text-[10px] text-[#8EAD83] font-bold uppercase tracking-wider flex items-center gap-1.5 mb-1">
                  <Award className="w-3 h-3 text-[#D5A64A]" />
                  <span>Experience</span>
                </div>
                <div className="text-white font-bold">{profile.farmingExperienceYears} Years</div>
                <div className="text-[#E5EDE0]/80 text-[11px]">Progressive Cultivator</div>
              </div>

              <div className="bg-[#1C3D2D] rounded-2xl p-3 border border-[#D4DFCD]">
                <div className="text-[10px] text-[#8EAD83] font-bold uppercase tracking-wider flex items-center gap-1.5 mb-1">
                  <Phone className="w-3 h-3 text-[#D5A64A]" />
                  <span>Contact</span>
                </div>
                <div className="text-white font-bold">{profile.phone}</div>
                <div className="text-[#E5EDE0]/80 text-[11px]">Aadhaar: {profile.aadhaarMasked}</div>
              </div>

              <div className="bg-[#1C3D2D] rounded-2xl p-3 border border-[#D4DFCD]">
                <div className="text-[10px] text-[#8EAD83] font-bold uppercase tracking-wider flex items-center gap-1.5 mb-1">
                  <Layers className="w-3 h-3 text-[#D5A64A]" />
                  <span>Total Holding</span>
                </div>
                <div className="text-white font-bold">{profile.totalLandAreaAcres} Acres</div>
                <div className="text-[#E5EDE0]/80 text-[11px]">{fields.length} Active Fields</div>
              </div>
            </div>

            {/* Main Crops Chips */}
            <div>
              <div className="text-[10px] font-bold text-[#8EAD83] uppercase tracking-wider mb-2">
                Main Crops Cultivated:
              </div>
              <div className="flex flex-wrap gap-1.5">
                {profile.mainCrops.map((c, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-1 rounded-xl bg-[#397B50]/60 border border-[#8EAD83]/40 text-white text-xs font-bold"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 4 Summary Telemetry Cards + Live Weather (7 cols) */}
        <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {/* Card 1: Total Holding */}
          <div className="bg-white border border-[#D4DFCD] rounded-3xl p-5 flex flex-col justify-between shadow-card">
            <div className="w-10 h-10 rounded-2xl bg-[#E5EDE0] text-[#244C38] flex items-center justify-center mb-2">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[11px] font-bold text-[#68766C] uppercase tracking-wider">
                Total Land
              </div>
              <div className="text-2xl sm:text-3xl font-black text-[#244C38] mt-1">
                {profile.totalLandAreaAcres} <span className="text-xs text-[#68766C] font-normal">Acres</span>
              </div>
              <p className="text-[11px] text-[#397B50] font-semibold mt-1">
                {(profile.totalLandAreaAcres * 0.404686).toFixed(2)} Hectares
              </p>
            </div>
          </div>

          {/* Card 2: Active Fields */}
          <div className="bg-white border border-[#D4DFCD] rounded-3xl p-5 flex flex-col justify-between shadow-card">
            <div className="w-10 h-10 rounded-2xl bg-[#E5EDE0] text-[#397B50] flex items-center justify-center mb-2">
              <Sprout className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[11px] font-bold text-[#68766C] uppercase tracking-wider">
                Active Fields
              </div>
              <div className="text-2xl sm:text-3xl font-black text-[#244C38] mt-1">
                {fields.length} <span className="text-xs text-[#68766C] font-normal">Plots</span>
              </div>
              <p className="text-[11px] text-[#397B50] font-semibold mt-1">
                100% Cultivated
              </p>
            </div>
          </div>

          {/* Card 3: Pending Reminders */}
          <div className="bg-white border border-[#D4DFCD] rounded-3xl p-5 flex flex-col justify-between shadow-card">
            <div className="w-10 h-10 rounded-2xl bg-[#F3F1E7] text-[#8A6748] flex items-center justify-center mb-2 border border-[#D5A64A]/40">
              <AlertCircle className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[11px] font-bold text-[#68766C] uppercase tracking-wider">
                Farm Alerts
              </div>
              <div className="text-2xl sm:text-3xl font-black text-[#244C38] mt-1">
                {activeReminders.length} <span className="text-xs text-[#68766C] font-normal">Tasks</span>
              </div>
              <p className="text-[11px] text-[#8A6748] font-semibold mt-1">
                Needs attention
              </p>
            </div>
          </div>

          {/* Card 4: Estimated Farm Income */}
          <div className="bg-white border border-[#D4DFCD] rounded-3xl p-5 flex flex-col justify-between shadow-card">
            <div className="w-10 h-10 rounded-2xl bg-[#D5A64A]/20 text-[#8A6748] flex items-center justify-center mb-2">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[11px] font-bold text-[#68766C] uppercase tracking-wider">
                Est. Income
              </div>
              <div className="text-2xl sm:text-3xl font-black text-[#244C38] mt-1">
                ₹{(totalRevenue / 100000).toFixed(1)}L
              </div>
              <p className="text-[11px] text-[#D5A64A] font-bold mt-1">
                Across {fields.length} Fields
              </p>
            </div>
          </div>

          {/* Live Weather Widget for District */}
          <div className="col-span-2 sm:col-span-4 bg-white border border-[#D4DFCD] rounded-3xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-card">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-[#F3F1E7] border border-[#D5A64A]/40 flex items-center justify-center text-[#D5A64A] shrink-0">
                <CloudSun className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs font-bold text-[#397B50] uppercase tracking-wide">
                  Agro-Weather Advisory • {profile.district}
                </div>
                <div className="text-lg font-black text-[#244C38]">
                  31°C • Partly Cloudy (Northeast Monsoon Phase)
                </div>
                <div className="text-xs text-[#68766C]">
                  Ideal conditions for samba paddy tillering and banana bunch swelling.
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4 text-xs text-[#1A3325] border-t sm:border-t-0 sm:border-l border-[#E5EDE0] pt-2 sm:pt-0 sm:pl-4 shrink-0">
              <div>
                <span className="text-[#68766C] block text-[10px] font-semibold">Humidity</span>
                <strong className="text-[#244C38]">76%</strong>
              </div>
              <div>
                <span className="text-[#68766C] block text-[10px] font-semibold">Wind</span>
                <strong className="text-[#244C38]">12 km/h NE</strong>
              </div>
              <div>
                <span className="text-[#68766C] block text-[10px] font-semibold">Rain Risk</span>
                <strong className="text-[#397B50]">40%</strong>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. INDIVIDUAL FIELD MANAGEMENT SECTION */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl font-black text-[#244C38] tracking-tight">
              Individual Field Management ({fields.length} Fields)
            </h2>
            <p className="text-xs sm:text-sm text-[#68766C]">
              Every field has its own soil type, pH, NPK fertility, crop, and irrigation setup.
            </p>
          </div>

          <button
            onClick={handleOpenAddField}
            className="px-4 py-2 rounded-xl bg-[#244C38] hover:bg-[#397B50] text-white text-xs font-bold transition flex items-center gap-2 shadow-sm self-start sm:self-auto cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Field</span>
          </button>
        </div>

        {/* Fields Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {fields.map((field) => (
            <div
              key={field.id}
              className={`bg-white border rounded-3xl p-5 shadow-card flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 ${
                selectedFieldId === field.id
                  ? 'border-[#397B50] ring-2 ring-[#397B50]/20'
                  : 'border-[#D4DFCD] hover:border-[#8EAD83]'
              }`}
            >
              <div className="space-y-4">
                {/* Header: Field Name & Actions */}
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-bold text-[#397B50] uppercase tracking-wider font-mono">
                      Field #{field.fieldNumber}
                    </span>
                    <h3 className="text-base font-bold text-[#244C38] line-clamp-1">{field.name}</h3>
                    <p className="text-[11px] text-[#68766C] line-clamp-1">{field.location}</p>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleOpenEditField(field)}
                      className="p-1.5 rounded-lg bg-[#F3F1E7] hover:bg-[#E5EDE0] text-[#244C38] transition cursor-pointer"
                      title="Edit Field"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    {fields.length > 1 && (
                      <button
                        onClick={() => deleteField(field.id)}
                        className="p-1.5 rounded-lg bg-[#F3F1E7] hover:bg-red-50 text-[#68766C] hover:text-red-600 transition cursor-pointer"
                        title="Delete Field"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Authentic Relevant Crop Plant Image */}
                <div className="relative h-36 w-full rounded-2xl overflow-hidden border border-[#D4DFCD] shadow-sm group bg-[#E5EDE0]">
                  <img
                    src={getFieldCropImage(field.currentCrop)}
                    alt={field.currentCrop}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/crops/paddy.jpg';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A3325]/85 via-black/15 to-transparent pointer-events-none" />

                  <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#244C38]/90 border border-white/25 backdrop-blur-sm shadow-sm">
                    <span className="w-2 h-2 rounded-full bg-[#D5A64A]" />
                    <span className="text-xs font-bold text-white">{field.currentCrop}</span>
                  </div>

                  <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between text-[11px]">
                    <span className="font-mono text-white bg-black/50 px-2 py-0.5 rounded backdrop-blur-sm">
                      {field.cropVariety || 'Standard Variety'}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-[#E5EDE0] text-[#244C38] text-[10px] font-bold">
                      {field.growthStage}
                    </span>
                  </div>
                </div>

                {/* Acreage & Current Crop Summary */}
                <div className="bg-[#F3F1E7] border border-[#D4DFCD] rounded-2xl p-3 flex items-center justify-between">
                  <div>
                    <div className="text-[10px] font-bold text-[#68766C] uppercase">Acreage</div>
                    <div className="text-base font-black text-[#244C38]">
                      {field.areaAcres} <span className="text-xs font-normal text-[#68766C]">Acres</span>
                    </div>
                    <div className="text-[10px] text-[#397B50] font-semibold">{field.areaHectares} ha</div>
                  </div>

                  <div className="text-right">
                    <div className="text-[10px] font-bold text-[#68766C] uppercase">Current Crop</div>
                    <div className="text-sm font-bold text-[#244C38]">{field.currentCrop}</div>
                    <div className="text-[10px] text-[#68766C]">{field.cropVariety}</div>
                  </div>
                </div>

                {/* Soil & Agronomic Metrics */}
                <div className="space-y-2 text-xs">
                  <div className="flex items-center justify-between py-1 border-b border-[#E5EDE0]">
                    <span className="text-[#68766C]">Soil Type:</span>
                    <strong className="text-[#1A3325]">{field.soilType}</strong>
                  </div>
                  <div className="flex items-center justify-between py-1 border-b border-[#E5EDE0]">
                    <span className="text-[#68766C]">Soil pH & Fertility:</span>
                    <span className="font-bold text-[#397B50]">pH {field.soilPh} • {field.fertilityLevel}</span>
                  </div>
                  <div className="flex items-center justify-between py-1 border-b border-[#E5EDE0]">
                    <span className="text-[#68766C]">NPK (kg/ha):</span>
                    <span className="font-mono text-[#1A3325] font-semibold">
                      N:{field.nitrogenKgHa} P:{field.phosphorusKgHa} K:{field.potassiumKgHa}
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-1">
                    <span className="text-[#68766C]">Irrigation:</span>
                    <strong className="text-[#1A3325]">{field.irrigationType}</strong>
                  </div>
                </div>

                {/* Soil Moisture Bar */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-[#68766C] flex items-center gap-1 font-semibold">
                      <Droplets className="w-3 h-3 text-[#397B50]" />
                      Moisture (Est.)
                    </span>
                    <strong className="text-[#244C38]">{field.soilMoisturePercent}%</strong>
                  </div>
                  <div className="w-full h-2 rounded-full bg-[#E5EDE0] overflow-hidden">
                    <div
                      className="h-full bg-[#397B50] rounded-full"
                      style={{ width: `${field.soilMoisturePercent}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="pt-4 mt-4 border-t border-[#E5EDE0] grid grid-cols-2 gap-2">
                <button
                  onClick={() => setFieldDetailsModal(field)}
                  className="py-2 px-2.5 rounded-xl bg-[#F3F1E7] hover:bg-[#E5EDE0] border border-[#D4DFCD] text-[#244C38] text-[11px] font-bold transition flex items-center justify-center gap-1 cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Full Details</span>
                </button>

                <button
                  onClick={() => {
                    setSelectedFieldId(field.id);
                    onNavigate('crop-selection');
                  }}
                  className="py-2 px-2.5 rounded-xl bg-[#244C38] hover:bg-[#397B50] text-white text-[11px] font-bold transition flex items-center justify-center gap-1 shadow-xs cursor-pointer"
                >
                  <span>Select Crop</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. ACTIVE SMART FARM REMINDERS & NOTIFICATION SECTION */}
      <div className="bg-white border border-[#D4DFCD] rounded-3xl p-6 sm:p-7 shadow-card space-y-4">
        <div className="flex items-center justify-between border-b border-[#E5EDE0] pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#E5EDE0] text-[#244C38] flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-[#397B50]" />
            </div>
            <div>
              <h3 className="text-lg font-black text-[#244C38]">Smart Farm Reminders & Irrigation Tasks</h3>
              <p className="text-xs text-[#68766C]">
                Prioritized tasks based on field moisture, weather advisory, and crop growth stages.
              </p>
            </div>
          </div>

          <span className="px-3 py-1 rounded-full bg-[#E5EDE0] text-[#244C38] text-xs font-bold hidden sm:inline-block">
            {activeReminders.length} Active Tasks
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-1">
          {activeReminders.map((notif) => (
            <div
              key={notif.id}
              className="bg-[#F3F1E7]/70 border border-[#D4DFCD] hover:border-[#8EAD83] rounded-2xl p-4 flex flex-col justify-between space-y-3 transition"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-[#397B50]">{notif.fieldName}</span>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white border border-[#D4DFCD] text-[#68766C]">
                    {notif.date}
                  </span>
                </div>
                <h4 className="text-sm font-bold text-[#244C38]">{notif.title}</h4>
                <p className="text-xs text-[#344A3D] leading-relaxed">{notif.message}</p>
              </div>

              <div className="flex items-center justify-between pt-2.5 border-t border-[#D4DFCD] text-xs">
                <button
                  onClick={() => onNavigate(notif.targetTab)}
                  className="text-[#244C38] font-bold flex items-center gap-1 hover:underline text-[11px] cursor-pointer"
                >
                  <span>Go to Module</span>
                  <ArrowRight className="w-3 h-3" />
                </button>

                <div className="flex items-center gap-3 text-[11px]">
                  <button
                    onClick={() => snoozeNotification(notif.id)}
                    className="text-[#68766C] hover:text-[#244C38] font-semibold cursor-pointer"
                  >
                    Snooze
                  </button>
                  <button
                    onClick={() => completeNotification(notif.id)}
                    className="px-2.5 py-1 rounded-lg bg-[#E5EDE0] hover:bg-[#d7e5cf] text-[#244C38] font-bold cursor-pointer"
                  >
                    Mark Done
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* =========================================================================
          MODAL A: ADD / EDIT FIELD MODAL
          ========================================================================= */}
      {fieldModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white border border-[#D4DFCD] rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6 shadow-2xl relative text-[#1A3325]">
            <button
              onClick={() => setFieldModalOpen(false)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-[#F3F1E7] hover:bg-[#E5EDE0] flex items-center justify-center text-[#244C38]"
            >
              <X className="w-4 h-4" />
            </button>

            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E5EDE0] text-[#244C38] text-xs font-bold mb-1">
                <Layers className="w-3.5 h-3.5" />
                <span>{editingFieldId ? 'Edit Field Record' : 'Add New Agricultural Field'}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-[#244C38]">
                {editingFieldId ? 'Update Field Information' : 'Register New Field Plot'}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block text-[#344A3D] font-semibold mb-1">Field Name / Number</label>
                <input
                  type="text"
                  value={fieldName}
                  onChange={(e) => setFieldName(e.target.value)}
                  className="w-full bg-white border border-[#C6D6BE] rounded-xl px-3 py-2 text-[#1A3325] font-medium focus:ring-2 focus:ring-[#397B50]"
                />
              </div>

              <div>
                <label className="block text-[#344A3D] font-semibold mb-1">Area (Acres)</label>
                <input
                  type="number"
                  step="0.25"
                  value={fieldAreaAcres}
                  onChange={(e) => setFieldAreaAcres(parseFloat(e.target.value) || 1)}
                  className="w-full bg-white border border-[#C6D6BE] rounded-xl px-3 py-2 text-[#1A3325] font-medium focus:ring-2 focus:ring-[#397B50]"
                />
              </div>

              <div>
                <label className="block text-[#344A3D] font-semibold mb-1">Soil Type</label>
                <select
                  value={fieldSoilType}
                  onChange={(e) => setFieldSoilType(e.target.value as SoilType)}
                  className="w-full bg-white border border-[#C6D6BE] rounded-xl px-3 py-2 text-[#1A3325] font-medium focus:ring-2 focus:ring-[#397B50]"
                >
                  <option value="Clay Loam">Clay Loam (களிமண் கலவை)</option>
                  <option value="Alluvial">Alluvial Soil (வண்டல் மண்)</option>
                  <option value="Red Loam">Red Loam (செம்மண்)</option>
                  <option value="Black Cotton">Black Cotton Soil (கரிசல் மண்)</option>
                  <option value="Sandy Loam">Sandy Loam (மணல் கலந்த மண்)</option>
                </select>
              </div>

              <div>
                <label className="block text-[#344A3D] font-semibold mb-1">Soil pH (5.0 – 9.0)</label>
                <input
                  type="number"
                  step="0.1"
                  value={fieldSoilPh}
                  onChange={(e) => setFieldSoilPh(parseFloat(e.target.value) || 7)}
                  className="w-full bg-white border border-[#C6D6BE] rounded-xl px-3 py-2 text-[#1A3325] font-medium focus:ring-2 focus:ring-[#397B50]"
                />
              </div>

              <div>
                <label className="block text-[#344A3D] font-semibold mb-1">Soil Fertility Level</label>
                <select
                  value={fieldFertility}
                  onChange={(e) => setFieldFertility(e.target.value as 'High' | 'Medium' | 'Low')}
                  className="w-full bg-white border border-[#C6D6BE] rounded-xl px-3 py-2 text-[#1A3325] font-medium focus:ring-2 focus:ring-[#397B50]"
                >
                  <option value="High">High Fertility</option>
                  <option value="Medium">Medium Fertility</option>
                  <option value="Low">Low Fertility</option>
                </select>
              </div>

              <div>
                <label className="block text-[#344A3D] font-semibold mb-1">Water Holding Capacity</label>
                <select
                  value={fieldWaterCapacity}
                  onChange={(e) => setFieldWaterCapacity(e.target.value as 'High' | 'Moderate' | 'Low')}
                  className="w-full bg-white border border-[#C6D6BE] rounded-xl px-3 py-2 text-[#1A3325] font-medium focus:ring-2 focus:ring-[#397B50]"
                >
                  <option value="High">High Retention (Wetland)</option>
                  <option value="Moderate">Moderate Retention</option>
                  <option value="Low">Low Retention (Well-drained)</option>
                </select>
              </div>

              <div>
                <label className="block text-[#344A3D] font-semibold mb-1">Irrigation Type</label>
                <select
                  value={fieldIrrigation}
                  onChange={(e) => setFieldIrrigation(e.target.value as IrrigationType)}
                  className="w-full bg-white border border-[#C6D6BE] rounded-xl px-3 py-2 text-[#1A3325] font-medium focus:ring-2 focus:ring-[#397B50]"
                >
                  <option value="Canal / Sluice">Canal / Sluice Gate</option>
                  <option value="Drip Irrigation">Drip Irrigation System</option>
                  <option value="Borewell Sprinkler">Borewell Sprinkler</option>
                  <option value="Open Well Lift">Open Well Lift</option>
                  <option value="Rainfed">Rainfed Only</option>
                </select>
              </div>

              <div>
                <label className="block text-[#344A3D] font-semibold mb-1">Water Availability</label>
                <select
                  value={fieldWaterAvail}
                  onChange={(e) => setFieldWaterAvail(e.target.value as WaterAvailability)}
                  className="w-full bg-white border border-[#C6D6BE] rounded-xl px-3 py-2 text-[#1A3325] font-medium focus:ring-2 focus:ring-[#397B50]"
                >
                  <option value="Abundant (Year-round)">Abundant (Year-round)</option>
                  <option value="Adequate (Seasonal)">Adequate (Seasonal)</option>
                  <option value="Scarce / Critical">Scarce / Critical</option>
                </select>
              </div>

              <div>
                <label className="block text-[#344A3D] font-semibold mb-1">Current Crop</label>
                <input
                  type="text"
                  value={fieldCurrCrop}
                  onChange={(e) => setFieldCurrCrop(e.target.value)}
                  className="w-full bg-white border border-[#C6D6BE] rounded-xl px-3 py-2 text-[#1A3325] font-medium focus:ring-2 focus:ring-[#397B50]"
                />
              </div>

              <div>
                <label className="block text-[#344A3D] font-semibold mb-1">Crop Variety</label>
                <input
                  type="text"
                  value={fieldCropVariety}
                  onChange={(e) => setFieldCropVariety(e.target.value)}
                  className="w-full bg-white border border-[#C6D6BE] rounded-xl px-3 py-2 text-[#1A3325] font-medium focus:ring-2 focus:ring-[#397B50]"
                />
              </div>

              <div>
                <label className="block text-[#344A3D] font-semibold mb-1">Previous Crop</label>
                <input
                  type="text"
                  value={fieldPrevCrop}
                  onChange={(e) => setFieldPrevCrop(e.target.value)}
                  className="w-full bg-white border border-[#C6D6BE] rounded-xl px-3 py-2 text-[#1A3325] font-medium focus:ring-2 focus:ring-[#397B50]"
                />
              </div>

              <div>
                <label className="block text-[#344A3D] font-semibold mb-1">Sowing Date</label>
                <input
                  type="date"
                  value={fieldSowingDate}
                  onChange={(e) => setFieldSowingDate(e.target.value)}
                  className="w-full bg-white border border-[#C6D6BE] rounded-xl px-3 py-2 text-[#1A3325] font-medium focus:ring-2 focus:ring-[#397B50]"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-[#D4DFCD] flex items-center justify-end gap-3">
              <button
                onClick={() => setFieldModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-[#F3F1E7] hover:bg-[#E5EDE0]/70 text-[#344A3D] text-xs font-bold"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveField}
                className="px-6 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-lg"
              >
                Save Field
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          MODAL B: FULL FIELD DETAILS MODAL
          ========================================================================= */}
      {fieldDetailsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white border border-[#D4DFCD] rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6 shadow-2xl relative text-[#1A3325]">
            <button
              onClick={() => setFieldDetailsModal(null)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-[#F3F1E7] hover:bg-[#E5EDE0] flex items-center justify-center text-[#244C38]"
            >
              <X className="w-4 h-4" />
            </button>

            <div>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#E5EDE0] text-[#244C38]">
                Field #{fieldDetailsModal.fieldNumber} Dossier
              </span>
              <h2 className="text-2xl font-black text-[#244C38] mt-1">{fieldDetailsModal.name}</h2>
              <p className="text-xs text-[#68766C]">{fieldDetailsModal.location}</p>
            </div>

            {/* Authentic Relevant Crop Plant Banner */}
            <div className="relative h-44 w-full rounded-2xl overflow-hidden border border-[#C6D6BE] shadow-lg group bg-[#E5EDE0]">
              <img
                src={getFieldCropImage(fieldDetailsModal.currentCrop)}
                alt={fieldDetailsModal.currentCrop}
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/crops/paddy.jpg';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#05140b] via-black/30 to-transparent pointer-events-none" />
              <div className="absolute bottom-3 left-4">
                <span className="text-xs font-bold text-[#397B50] uppercase tracking-widest font-mono">
                  Active Field Crop
                </span>
                <h4 className="text-2xl font-black text-white flex items-center gap-2">
                  {fieldDetailsModal.currentCrop}
                  <span className="text-sm font-normal text-[#244C38]">({fieldDetailsModal.cropVariety})</span>
                </h4>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
              <div className="bg-[#F3F1E7] p-3 rounded-2xl border border-[#D4DFCD]">
                <span className="text-[#68766C] block text-[10px]">Area</span>
                <strong className="text-white text-sm">{fieldDetailsModal.areaAcres} Acres</strong>
                <span className="text-[#68766C] block text-[10px]">({fieldDetailsModal.areaHectares} ha)</span>
              </div>

              <div className="bg-[#F3F1E7] p-3 rounded-2xl border border-[#D4DFCD]">
                <span className="text-[#68766C] block text-[10px]">Soil Type & pH</span>
                <strong className="text-white text-sm">{fieldDetailsModal.soilType}</strong>
                <span className="text-[#244C38] block text-[10px]">pH {fieldDetailsModal.soilPh}</span>
              </div>

              <div className="bg-[#F3F1E7] p-3 rounded-2xl border border-[#D4DFCD]">
                <span className="text-[#68766C] block text-[10px]">Current Crop</span>
                <strong className="text-white text-sm">{fieldDetailsModal.currentCrop}</strong>
                <span className="text-[#68766C] block text-[10px]">{fieldDetailsModal.cropVariety}</span>
              </div>

              <div className="bg-[#F3F1E7] p-3 rounded-2xl border border-[#D4DFCD]">
                <span className="text-[#68766C] block text-[10px]">Growth Stage</span>
                <strong className="text-[#244C38] text-sm">{fieldDetailsModal.growthStage}</strong>
                <span className="text-[#68766C] block text-[10px]">DAS: {fieldDetailsModal.daysAfterSowing}</span>
              </div>

              <div className="bg-[#F3F1E7] p-3 rounded-2xl border border-[#D4DFCD]">
                <span className="text-[#68766C] block text-[10px]">Irrigation Setup</span>
                <strong className="text-white text-sm">{fieldDetailsModal.irrigationType}</strong>
                <span className="text-cyan-300 block text-[10px]">{fieldDetailsModal.waterAvailability}</span>
              </div>

              <div className="bg-[#F3F1E7] p-3 rounded-2xl border border-[#D4DFCD]">
                <span className="text-[#68766C] block text-[10px]">Previous Crop</span>
                <strong className="text-white text-sm">{fieldDetailsModal.previousCrop}</strong>
                <span className="text-[#68766C] block text-[10px]">Crop Rotation OK</span>
              </div>
            </div>

            {/* Soil Nutrient Values */}
            <div className="bg-[#F3F1E7] border border-[#D4DFCD] rounded-2xl p-4 space-y-2 text-xs">
              <span className="text-[10px] font-bold text-[#68766C] uppercase tracking-wider block">
                Soil Available Nutrients (Lab Test STCR Values)
              </span>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="bg-[#F3F1E7] p-2 rounded-xl">
                  <span className="text-[#68766C] block text-[10px]">Nitrogen (N)</span>
                  <strong className="text-[#397B50] text-sm">{fieldDetailsModal.nitrogenKgHa} kg/ha</strong>
                </div>
                <div className="bg-[#F3F1E7] p-2 rounded-xl">
                  <span className="text-[#68766C] block text-[10px]">Phosphorus (P)</span>
                  <strong className="text-[#397B50] text-sm">{fieldDetailsModal.phosphorusKgHa} kg/ha</strong>
                </div>
                <div className="bg-[#F3F1E7] p-2 rounded-xl">
                  <span className="text-[#68766C] block text-[10px]">Potassium (K)</span>
                  <strong className="text-[#397B50] text-sm">{fieldDetailsModal.potassiumKgHa} kg/ha</strong>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#D4DFCD]">
              <button
                onClick={() => setFieldDetailsModal(null)}
                className="px-4 py-2 rounded-xl bg-[#F3F1E7] hover:bg-[#E5EDE0]/70 text-[#344A3D] text-xs font-bold"
              >
                Close
              </button>
              <button
                onClick={() => {
                  setSelectedFieldId(fieldDetailsModal.id);
                  setFieldDetailsModal(null);
                  onNavigate('crop-selection');
                }}
                className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-2"
              >
                <span>AI Crop Recommendation for this Field</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          MODAL C: EDIT FARMER PROFILE MODAL
          ========================================================================= */}
      {profileModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white border border-[#D4DFCD] rounded-3xl max-w-lg w-full p-6 space-y-4 shadow-2xl relative text-[#1A3325]">
            <button
              onClick={() => setProfileModalOpen(false)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-[#F3F1E7] hover:bg-[#E5EDE0] flex items-center justify-center text-[#244C38]"
            >
              <X className="w-4 h-4" />
            </button>

            <h2 className="text-xl font-black text-[#244C38]">Edit Farmer Profile</h2>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-[#344A3D] font-semibold mb-1">Farmer Full Name</label>
                <input
                  type="text"
                  value={profName}
                  onChange={(e) => setProfName(e.target.value)}
                  className="w-full bg-white border border-[#C6D6BE] rounded-xl px-3 py-2 text-[#1A3325] font-medium focus:ring-2 focus:ring-[#397B50]"
                />
              </div>

              <div>
                <label className="block text-[#344A3D] font-semibold mb-1">Contact Phone</label>
                <input
                  type="text"
                  value={profPhone}
                  onChange={(e) => setProfPhone(e.target.value)}
                  className="w-full bg-white border border-[#C6D6BE] rounded-xl px-3 py-2 text-[#1A3325] font-medium focus:ring-2 focus:ring-[#397B50]"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[#344A3D] font-semibold mb-1">Village</label>
                  <input
                    type="text"
                    value={profVillage}
                    onChange={(e) => setProfVillage(e.target.value)}
                    className="w-full bg-white border border-[#C6D6BE] rounded-xl px-3 py-2 text-[#1A3325] font-medium focus:ring-2 focus:ring-[#397B50]"
                  />
                </div>
                <div>
                  <label className="block text-[#344A3D] font-semibold mb-1">District</label>
                  <input
                    type="text"
                    value={profDistrict}
                    onChange={(e) => setProfDistrict(e.target.value)}
                    className="w-full bg-white border border-[#C6D6BE] rounded-xl px-3 py-2 text-[#1A3325] font-medium focus:ring-2 focus:ring-[#397B50]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[#344A3D] font-semibold mb-1">Farming Experience (Years)</label>
                <input
                  type="number"
                  value={profExp}
                  onChange={(e) => setProfExp(parseInt(e.target.value) || 1)}
                  className="w-full bg-white border border-[#C6D6BE] rounded-xl px-3 py-2 text-[#1A3325] font-medium focus:ring-2 focus:ring-[#397B50]"
                />
              </div>
            </div>

            <div className="pt-3 border-t border-[#D4DFCD] flex items-center justify-end gap-3">
              <button
                onClick={() => setProfileModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-[#F3F1E7] hover:bg-[#E5EDE0]/70 text-[#344A3D] text-xs font-bold"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveProfile}
                className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-md"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
      </div>
    </div>
  );
}
