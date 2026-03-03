import React, { useState } from 'react';

export const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="flex items-center justify-between bg-[#FFFEF5] border-neutral-200 px-10 py-4 border-b max-sm:px-5">
      <img
        src="https://placehold.co/80x32/111111/111111"
        alt="Logo"
        className="h-[32px]"
      />
      <nav className="flex items-center gap-8 max-md:hidden">
        <a href="#features" className="text-[#111111] text-sm font-medium cursor-pointer hover:opacity-80">
          Features
        </a>
        <a href="#pricing" className="text-[#111111] text-sm font-medium cursor-pointer hover:opacity-80">
          Pricing
        </a>
      </nav>
      <div className="flex items-center gap-4">
        <button className="bg-[#111111] text-white text-sm font-semibold rounded cursor-pointer px-6 py-2.5 border-[3px] border-[#111111] hover:bg-[#333333] transition-colors">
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
