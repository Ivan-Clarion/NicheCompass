import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Logo from '../../assets/logo/Logo2.png';

export const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-50 flex items-center justify-between bg-[#FFFEF5] border-neutral-200 px-10 py-4 border-b max-sm:px-5">
      <div 
        className="cursor-pointer flex items-center gap-2"
        onClick={() => navigate('/')}
      >
        <img src={Logo} alt="Logo" className="h-12 object-contain" />
      </div>
      <nav className="flex items-center gap-8 max-md:hidden">
        <a href="#features" className="text-[#111111] text-sm font-bold cursor-pointer hover:opacity-80">
          Features
        </a>
        <a href="#pricing" className="text-[#111111] text-sm font-bold cursor-pointer hover:opacity-80">
          Pricing
        </a>
      </nav>
      <div className="flex items-center gap-4">
        <button 
          onClick={() => navigate('/login')}
          className="bg-white text-black text-sm font-black rounded-none cursor-pointer px-6 py-2.5 border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all"
        >
          Login
        </button>
        <button 
          className="hidden cursor-pointer max-md:block"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle mobile menu"
        >
          <i className="ti ti-menu-2 text-2xl" />
        </button>
      </div>
    </header>
  );
};
