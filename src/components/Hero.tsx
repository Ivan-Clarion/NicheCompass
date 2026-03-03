import React, { useState } from 'react';

export const Hero: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const handleAnalyze = () => {
    if (searchQuery.trim()) {
      console.log('Analyzing:', searchQuery);
      // Here you would typically make an API call
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleAnalyze();
    }
  };

  return (
    <section className="flex flex-col items-center pt-20 pb-[60px] px-5 max-sm:pt-10">
      <div className="bg-[#FF00FF] text-white text-xs font-bold rounded mb-8 px-4 py-1.5 border-2 border-[#111111]">
        V2.0 IS LIVE
      </div>
      
      <div className="text-center mb-10">
        <h1 className="text-[#111111] text-[64px] font-black leading-[1.1] mb-2 max-sm:text-[40px]">
          DON'T SEARCH FOR
        </h1>
        <div className="bg-[#FFD700] text-[#111111] text-[64px] font-black leading-[1.1] mb-2 px-4 py-2 border-[3px] border-[#111111] max-sm:text-[40px] max-sm:px-3 max-sm:py-1">
          IDEAS.
        </div>
        <div className="text-[#111111] text-[64px] font-black leading-[1.1] mb-2 max-sm:text-[40px]">
          SEARCH FOR
          <div className="text-[#00D4FF]">PROBLEMS.</div>
        </div>
      </div>
      
      <p className="text-[#666666] text-base leading-normal text-center max-w-[600px] mb-10 max-sm:text-sm">
        Stop guessing what the market wants. Our AI scrapes millions of
        conversations to find painful problems people are begging to pay
        for.
      </p>
      
      <div className="w-full max-w-[600px] bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] mb-6 p-2 rounded-lg border-[3px] border-[#111111]">
        <div className="flex items-center gap-3">
          <i className="ti ti-search text-xl text-[#999999] ml-2" />
          <input
            type="text"
            placeholder="e.g. 'productivity for remote teams'"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyPress={handleKeyPress}
            className="flex-1 text-[#111111] text-base bg-transparent border-none outline-none max-sm:text-sm"
          />
          <button 
            onClick={handleAnalyze}
            className="bg-[#FFD700] text-[#111111] text-sm font-bold rounded cursor-pointer flex items-center gap-2 px-6 py-3 border-2 border-[#111111] max-sm:text-xs max-sm:px-4 max-sm:py-2.5 hover:bg-[#FFE55C] transition-colors"
          >
            ANALYZE
            <i className="ti ti-arrow-right text-base" />
          </button>
        </div>
      </div>
      
      <div className="flex items-center gap-2">
        <div className="flex items-center">
          <img
            src="https://placehold.co/32x32/FF6B6B/FF6B6B"
            alt="User"
            className="w-[32px] h-[32px] rounded-full border-[2px] border-[#FFFFFF]"
          />
          <img
            src="https://placehold.co/32x32/4ECDC4/4ECDC4"
            alt="User"
            className="w-[32px] h-[32px] rounded-full border-[2px] border-[#FFFFFF] -ml-[12px]"
          />
          <img
            src="https://placehold.co/32x32/FFD93D/FFD93D"
            alt="User"
            className="w-[32px] h-[32px] rounded-full border-[2px] border-[#FFFFFF] -ml-[12px]"
          />
        </div>
        <p className="text-[#111111] text-sm font-semibold max-sm:text-xs">
          Join 10,000+ indie hackers shipping profitable products.
        </p>
      </div>
    </section>
  );
};
