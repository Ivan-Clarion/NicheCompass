import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#111111] px-5 py-10">
      <div className="max-w-[1200px] flex items-center justify-between mx-auto max-sm:flex-col max-sm:gap-6">
        <div className="flex items-center gap-3">
          <img
            src="https://placehold.co/32x32/FFFFFF/FFFFFF"
            alt="Logo"
            className="w-[32px] h-[32px]"
          />
          <span className="text-white text-base font-bold">NICHECOMPASS</span>
        </div>
        <nav className="flex items-center gap-6 max-sm:flex-col max-sm:gap-4">
          <a href="/privacy" className="text-white text-sm cursor-pointer hover:opacity-80">
            PRIVACY
          </a>
          <a href="/terms" className="text-white text-sm cursor-pointer hover:opacity-80">
            TERMS
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-white text-sm cursor-pointer hover:opacity-80">
            TWITTER
          </a>
        </nav>
        <div className="text-[#999999] text-sm max-sm:text-center">
          © 2023 NicheCompass Inc.
        </div>
      </div>
    </footer>
  );
};
