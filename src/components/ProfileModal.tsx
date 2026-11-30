import React, { useState } from 'react';
import { useFarmer } from '../context/FarmerContext';
import { X, User, Phone, MapPin, Award, Layers, Save } from 'lucide-react';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ProfileModal({ isOpen, onClose }: ProfileModalProps) {
  const { profile, updateProfile, fields } = useFarmer();

  const [name, setName] = useState(profile.name);
  const [phone, setPhone] = useState(profile.phone);
  const [village, setVillage] = useState(profile.village);
  const [district, setDistrict] = useState(profile.district);
  const [state, setState] = useState(profile.state);
  const [experience, setExperience] = useState(profile.farmingExperienceYears);

  if (!isOpen) return null;

  const handleSave = () => {
    updateProfile({
      name,
      phone,
      village,
      district,
      state,
      farmingExperienceYears: experience
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A3325]/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white border border-[#D4DFCD] rounded-3xl max-w-md w-full p-6 space-y-5 shadow-2xl relative text-[#1A3325]">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-[#F3F1E7] hover:bg-[#E5EDE0] flex items-center justify-center text-[#59665D] hover:text-[#244C38] cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-[#244C38] border-2 border-[#D5A64A] flex items-center justify-center text-[#D5A64A] font-black text-lg">
            {profile.name.charAt(0)}
          </div>
          <div>
            <h3 className="text-lg font-black text-[#244C38]">{profile.name}</h3>
            <span className="text-xs text-[#397B50] font-mono font-bold">Kisan ID: {profile.kisanId}</span>
          </div>
        </div>

        <div className="space-y-3 text-xs">
          <div>
            <label className="block text-[#244C38] font-bold mb-1">Farmer Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-white border border-[#C6D6BE] rounded-xl px-3 py-2 text-[#1A3325] focus:ring-2 focus:ring-[#397B50]"
            />
          </div>

          <div>
            <label className="block text-[#244C38] font-bold mb-1">Mobile Contact</label>
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full bg-white border border-[#C6D6BE] rounded-xl px-3 py-2 text-[#1A3325] focus:ring-2 focus:ring-[#397B50]"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-[#244C38] font-bold mb-1">Village</label>
              <input
                type="text"
                value={village}
                onChange={(e) => setVillage(e.target.value)}
                className="w-full bg-white border border-[#C6D6BE] rounded-xl px-3 py-2 text-[#1A3325] focus:ring-2 focus:ring-[#397B50]"
              />
            </div>
            <div>
              <label className="block text-[#244C38] font-bold mb-1">District</label>
              <input
                type="text"
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="w-full bg-white border border-[#C6D6BE] rounded-xl px-3 py-2 text-[#1A3325] focus:ring-2 focus:ring-[#397B50]"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-[#244C38] font-bold mb-1">State</label>
              <input
                type="text"
                value={state}
                onChange={(e) => setState(e.target.value)}
                className="w-full bg-white border border-[#C6D6BE] rounded-xl px-3 py-2 text-[#1A3325] focus:ring-2 focus:ring-[#397B50]"
              />
            </div>
            <div>
              <label className="block text-[#244C38] font-bold mb-1">Farming Experience (Years)</label>
              <input
                type="number"
                value={experience}
                onChange={(e) => setExperience(parseInt(e.target.value) || 1)}
                className="w-full bg-white border border-[#C6D6BE] rounded-xl px-3 py-2 text-[#1A3325] focus:ring-2 focus:ring-[#397B50]"
              />
            </div>
          </div>

          <div className="bg-[#F3F1E7] p-3 rounded-2xl border border-[#D4DFCD] text-[#344A3D] space-y-1">
            <div className="flex items-center justify-between">
              <span>Total Landholding:</span>
              <strong className="text-[#244C38]">{profile.totalLandAreaAcres} Acres</strong>
            </div>
            <div className="flex items-center justify-between">
              <span>Operational Fields:</span>
              <strong className="text-[#397B50]">{fields.length} Active Plots</strong>
            </div>
          </div>
        </div>

        <div className="pt-2 flex items-center justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-[#F3F1E7] hover:bg-[#E5EDE0] text-[#344A3D] text-xs font-bold cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-5 py-2 rounded-xl bg-[#244C38] hover:bg-[#397B50] text-white text-xs font-bold flex items-center gap-1.5 shadow-sm cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>Save Profile</span>
          </button>
        </div>
      </div>
    </div>
  );
}
