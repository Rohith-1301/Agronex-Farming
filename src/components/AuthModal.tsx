import React, { useState } from 'react';
import { UserRole } from '../types';
import { X, User, Phone, MapPin, CheckCircle, ShieldCheck } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (name: string, role: UserRole) => void;
}

export default function AuthModal({ isOpen, onClose, onLoginSuccess }: AuthModalProps) {
  const [isRegister, setIsRegister] = useState(false);
  const [role, setRole] = useState<UserRole>('farmer');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [district, setDistrict] = useState('Thanjavur');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLoginSuccess(name || 'செல்வராஜ் முனியப்பன் (Selvaraj)', role);
    onClose();
  };

  const loginAsDemo = (demoName: string, demoRole: UserRole) => {
    onLoginSuccess(demoName, demoRole);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A3325]/60 backdrop-blur-sm">
      <div className="bg-white border border-[#D4DFCD] rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl relative space-y-4 text-[#1A3325]">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-[#68766C] hover:text-[#244C38] cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center pb-2">
          <div className="w-12 h-12 rounded-2xl bg-[#E5EDE0] border border-[#C6D6BE] flex items-center justify-center text-[#244C38] mx-auto mb-2">
            <User className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-black text-[#244C38]">
            {isRegister ? 'Farmer Registration' : 'Farmer Portal Login (உள்நுழைவு)'}
          </h3>
          <p className="text-xs text-[#68766C]">Access personalized farm digital twins and mandi listings</p>
        </div>

        {/* Quick Demo Instant Logins */}
        <div className="bg-[#F3F1E7] p-3 rounded-2xl border border-[#D4DFCD] space-y-2">
          <span className="text-[11px] font-bold text-[#59665D] uppercase tracking-wider block">
            Instant Demo Sign-in:
          </span>
          <div className="grid grid-cols-3 gap-2 text-xs">
            <button
              type="button"
              onClick={() => loginAsDemo('செல்வராஜ் (Farmer)', 'farmer')}
              className="p-2 rounded-xl bg-[#244C38] hover:bg-[#397B50] text-white font-bold text-center transition cursor-pointer"
            >
              🧑‍🌾 Farmer
            </button>
            <button
              type="button"
              onClick={() => loginAsDemo('Sree Rice Mill (Buyer)', 'buyer')}
              className="p-2 rounded-xl bg-white hover:bg-[#E5EDE0] border border-[#C6D6BE] text-[#244C38] font-bold text-center transition cursor-pointer"
            >
              🏢 Buyer
            </button>
            <button
              type="button"
              onClick={() => loginAsDemo('Dr. K. Ramasamy (Expert)', 'expert')}
              className="p-2 rounded-xl bg-white hover:bg-[#E5EDE0] border border-[#C6D6BE] text-[#244C38] font-bold text-center transition cursor-pointer"
            >
              🎓 Expert
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
          <div>
            <label className="block text-[#244C38] font-bold mb-1">Select Role</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as UserRole)}
              className="w-full bg-white border border-[#C6D6BE] rounded-xl px-3 py-2 text-[#1A3325] font-semibold focus:ring-2 focus:ring-[#397B50]"
            >
              <option value="farmer">Farmer (விவசாயி)</option>
              <option value="buyer">Produce Buyer / Trader (வியாபாரி)</option>
              <option value="expert">Agronomist / Expert (வேளாண் விஞ்ஞானி)</option>
              <option value="admin">Administrator</option>
            </select>
          </div>

          <div>
            <label className="block text-[#244C38] font-bold mb-1">Full Name</label>
            <input
              type="text"
              required
              placeholder="e.g. செல்வராஜ் முனியப்பன்"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-white border border-[#C6D6BE] rounded-xl px-3 py-2 text-[#1A3325] focus:ring-2 focus:ring-[#397B50]"
            />
          </div>

          <div>
            <label className="block text-[#244C38] font-bold mb-1">Mobile Number (Aadhaar / OTP)</label>
            <input
              type="tel"
              required
              placeholder="+91 94432 XXXXX"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full bg-white border border-[#C6D6BE] rounded-xl px-3 py-2 text-[#1A3325] focus:ring-2 focus:ring-[#397B50]"
            />
          </div>

          <div>
            <label className="block text-[#244C38] font-bold mb-1">District (மாவட்டம்)</label>
            <select
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
              className="w-full bg-white border border-[#C6D6BE] rounded-xl px-3 py-2 text-[#1A3325] font-semibold focus:ring-2 focus:ring-[#397B50]"
            >
              <option value="Thanjavur">Thanjavur (தஞ்சாவூர்)</option>
              <option value="Coimbatore">Coimbatore (கோவை)</option>
              <option value="Madurai">Madurai (மதுரை)</option>
              <option value="Tiruchirappalli">Tiruchirappalli (திருச்சி)</option>
              <option value="Erode">Erode (ஈரோடு)</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-2xl bg-[#244C38] hover:bg-[#397B50] text-white font-bold text-xs shadow-sm transition mt-2 cursor-pointer"
          >
            {isRegister ? 'Complete Registration' : 'Sign In to Farm Dashboard'}
          </button>
        </form>

        <div className="text-center pt-2 text-[11px] text-[#68766C]">
          <button
            type="button"
            onClick={() => setIsRegister(!isRegister)}
            className="text-[#397B50] hover:underline font-bold cursor-pointer"
          >
            {isRegister ? 'Already have an account? Sign In' : 'New Farmer? Register your land here'}
          </button>
        </div>
      </div>
    </div>
  );
}
