import React, { useState } from 'react';
import { model } from '../../lib/gemini';
import { X } from 'lucide-react';

export const Hero: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [analysisResult, setAnalysisResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAnalyze = async () => {
    if (searchQuery.trim()) {
      setLoading(true);
      setAnalysisResult('');
      try {
        const prompt = `Analyze the business or niche: "${searchQuery}". Provide a detailed analysis covering the following topics: Market Saturation, Potential for Innovation, and Key Challenges. For each topic, start with a title in Markdown bold (e.g., **Market Saturation**), followed by the analysis for that topic. Use '***' to separate each main topic.`;
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();
        setAnalysisResult(text);
        setIsModalOpen(true);
      } catch (error) {
        console.error("Error during AI generation:", error);
        setAnalysisResult('An error occurred during the analysis.');
        setIsModalOpen(true);
      } finally {
        setLoading(false);
      }
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleAnalyze();
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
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
            disabled={loading}
            className="bg-[#FFD700] text-[#111111] text-sm font-bold rounded cursor-pointer flex items-center gap-2 px-6 py-3 border-2 border-[#111111] max-sm:text-xs max-sm:px-4 max-sm:py-2.5 hover:bg-[#FFE55C] transition-colors disabled:opacity-50"
          >
            {loading ? 'ANALYZING...' : 'ANALYZE'}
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

      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-30 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white/80 rounded-2xl shadow-lg max-w-4xl w-full p-8 border-4 border-black relative backdrop-filter backdrop-blur-lg">
            <button onClick={closeModal} className="absolute top-6 right-6 text-black z-10"><X size={28} /></button>
            <h2 className="text-4xl font-black mb-8 text-center">Analysis Results</h2>
            <div className="max-h-[65vh] overflow-y-auto pr-4 space-y-6">
              {analysisResult.split('***').map((part, index) => {
                const titleMatch = part.match(/\*\*(.*?)\*\*/);
                const title = titleMatch ? titleMatch[1] : null;
                const description = title ? part.replace(`**${title}**`, '') : part;
                return (
                  <div key={index} className="bg-white/60 p-6 rounded-xl border-2 border-black/10 shadow-lg backdrop-blur-md">
                    {title && <h3 className="text-xl font-bold mb-3 text-black/80">{title}</h3>}
                    <p className="text-gray-800 leading-relaxed">{description.trim()}</p>
                  </div>
                );
              })}
            </div>
            <button onClick={() => window.location.href='/signup'} className="w-full mt-8 py-4 bg-[#FFD700] border-4 border-black font-bold text-xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all uppercase">
              Try Now
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
