import React, { useState } from 'react';
import { UserRole } from '../types';
import { AccountRole, BuyerCategory } from '../types/marketplace';
import { useMarketplace } from '../context/MarketplaceContext';
import { X, User, Building2 } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (name: string, role: UserRole) => void;
  onAfterRoleChange?: (role: AccountRole) => void;
}

export default function AuthModal({
  isOpen,
  onClose,
  onLoginSuccess,
  onAfterRoleChange
}: AuthModalProps) {
  const { registerOrLogin, switchDemoRole } = useMarketplace();
  const [isRegister, setIsRegister] = useState(false);
  const [role, setRole] = useState<AccountRole>('farmer');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [district, setDistrict] = useState('Thanjavur');
  const [state, setState] = useState('Tamil Nadu');
  const [companyName, setCompanyName] = useState('');
  const [buyerCategory, setBuyerCategory] = useState<BuyerCategory>('Wholesaler');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const displayName =
      name.trim() || (role === 'buyer' ? 'S. Natarajan' : 'Ramesh Kumar');

    registerOrLogin({
      name: displayName,
      role,
      phone: phone || '+91 98421 67890',
      email: email || '',
      district,
      state,
      companyName: role === 'buyer' ? companyName : undefined,
      buyerCategory: role === 'buyer' ? buyerCategory : undefined
    });

    onLoginSuccess(displayName, role);
    onAfterRoleChange?.(role);
    onClose();
  };

  const loginAsDemo = (demoName: string, demoRole: AccountRole) => {
    switchDemoRole(demoRole);
    onLoginSuccess(demoName, demoRole);
    onAfterRoleChange?.(demoRole);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A3325]/60 backdrop-blur-sm">
      <div className="bg-white border border-[#D4DFCD] rounded-3xl p-6 sm:p-8 max-w-md w-full max-h-[92vh] overflow-y-auto shadow-2xl relative space-y-4 text-[#1A3325]">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-[#68766C] hover:text-[#244C38] cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center pb-1">
          <div className="w-12 h-12 rounded-2xl bg-[#E5EDE0] border border-[#C6D6BE] flex items-center justify-center text-[#244C38] mx-auto mb-2">
            {role === 'buyer' ? <Building2 className="w-6 h-6" /> : <User className="w-6 h-6" />}
          </div>
          <h3 className="text-xl font-black text-[#244C38]">
            {isRegister
              ? `Create ${role === 'buyer' ? 'Buyer' : 'Farmer'} Account`
              : 'AGRONEX Portal Login'}
          </h3>
          <p className="text-xs text-[#68766C]">
            Select Farmer or Buyer account to access your dedicated dashboard
          </p>
        </div>

        {/* Account-Type Selection */}
        <div className="grid grid-cols-2 gap-2 bg-[#F3F1E7] p-1.5 rounded-2xl border border-[#D4DFCD]">
          <button
            type="button"
            onClick={() => setRole('farmer')}
            className={`py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
              role === 'farmer'
                ? 'bg-[#244C38] text-white shadow-sm'
                : 'text-[#344A3D] hover:text-[#244C38]'
            }`}
          >
            Farmer Account
          </button>
          <button
            type="button"
            onClick={() => setRole('buyer')}
            className={`py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
              role === 'buyer'
                ? 'bg-[#244C38] text-white shadow-sm'
                : 'text-[#344A3D] hover:text-[#244C38]'
            }`}
          >
            Buyer Account
          </button>
        </div>

        {/* Quick Instant Role Switchers */}
        <div className="bg-[#F3F1E7] p-3 rounded-2xl border border-[#D4DFCD] space-y-2">
          <span className="text-[11px] font-bold text-[#59665D] uppercase tracking-wider block">
            Quick Switch Workspace:
          </span>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <button
              type="button"
              onClick={() => loginAsDemo('Ramesh Kumar', 'farmer')}
              className="p-2 rounded-xl bg-[#244C38] hover:bg-[#397B50] text-white font-bold text-center transition cursor-pointer"
            >
              Switch to Farmer
            </button>
            <button
              type="button"
              onClick={() => loginAsDemo('Cauvery Delta Mills', 'buyer')}
              className="p-2 rounded-xl bg-white hover:bg-[#E5EDE0] border border-[#C6D6BE] text-[#244C38] font-bold text-center transition cursor-pointer"
            >
              Switch to Buyer
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3 text-xs">
          <div>
            <label className="block text-[#244C38] font-bold mb-1">Full Name</label>
            <input
              type="text"
              required
              placeholder={role === 'buyer' ? 'e.g. S. Natarajan' : 'e.g. Ramesh Kumar'}
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-white border border-[#C6D6BE] rounded-xl px-3 py-2 text-[#1A3325]"
            />
          </div>

          {role === 'buyer' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div>
                <label className="block text-[#244C38] font-bold mb-1">Company / Business Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Sri Murugan Rice Mill"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="w-full bg-white border border-[#C6D6BE] rounded-xl px-3 py-2 text-[#1A3325]"
                />
              </div>
              <div>
                <label className="block text-[#244C38] font-bold mb-1">Buyer Category</label>
                <select
                  value={buyerCategory}
                  onChange={(e) => setBuyerCategory(e.target.value as BuyerCategory)}
                  className="w-full bg-white border border-[#C6D6BE] rounded-xl px-3 py-2 text-[#1A3325] font-semibold"
                >
                  <option value="Wholesaler">Wholesaler</option>
                  <option value="Retailer">Retailer</option>
                  <option value="Trader">Trader</option>
                  <option value="Exporter">Exporter</option>
                  <option value="Food Processing Company">Food Processing Company</option>
                  <option value="Agri Co-op">Agri Co-op</option>
                </select>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div>
              <label className="block text-[#244C38] font-bold mb-1">Mobile Number</label>
              <input
                type="tel"
                required
                placeholder="+91 94432 XXXXX"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-white border border-[#C6D6BE] rounded-xl px-3 py-2 text-[#1A3325]"
              />
            </div>
            <div>
              <label className="block text-[#244C38] font-bold mb-1">Email (Optional)</label>
              <input
                type="email"
                placeholder="name@agronex.in"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white border border-[#C6D6BE] rounded-xl px-3 py-2 text-[#1A3325]"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="block text-[#244C38] font-bold mb-1">District</label>
              <input
                type="text"
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="w-full bg-white border border-[#C6D6BE] rounded-xl px-3 py-2 text-[#1A3325]"
              />
            </div>
            <div>
              <label className="block text-[#244C38] font-bold mb-1">State</label>
              <input
                type="text"
                value={state}
                onChange={(e) => setState(e.target.value)}
                className="w-full bg-white border border-[#C6D6BE] rounded-xl px-3 py-2 text-[#1A3325]"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-2xl bg-[#244C38] hover:bg-[#397B50] text-white font-bold text-xs shadow-sm transition mt-1 cursor-pointer"
          >
            {isRegister
              ? `Register & Open ${role === 'buyer' ? 'Buyer' : 'Farmer'} Dashboard`
              : `Sign In as ${role === 'buyer' ? 'Buyer' : 'Farmer'}`}
          </button>
        </form>

        <div className="text-center pt-1 text-[11px] text-[#68766C]">
          <button
            type="button"
            onClick={() => setIsRegister(!isRegister)}
            className="text-[#397B50] hover:underline font-bold cursor-pointer"
          >
            {isRegister ? 'Already registered? Sign In' : 'New Farmer or Buyer? Register here'}
          </button>
        </div>
      </div>
    </div>
  );
}
