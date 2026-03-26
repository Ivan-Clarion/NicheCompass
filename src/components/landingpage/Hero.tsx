import React, { useState } from 'react';
import { model } from '../../lib/gemini';
import { X, TrendingUp, Zap, AlertTriangle, Lock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const UnlockedAnalysis: React.FC<{ rawText: string; color: string; icon: React.ReactNode }> = ({ rawText, color, icon }) => {
  const cleanedText = rawText.trim().replace(/^[#*\s-]+/gm, '');
  const parts = cleanedText.split(/:(.*)/s);

  let title: string | null = null;
  let description: string;

  if (parts.length > 1 && parts[0].length < 100) {
    title = parts[0].replace(/\*\*/g, '').trim();
    description = parts[1] || '';
  } else {
    description = cleanedText;
    const titleMatch = description.match(/\*\*(.*?)\*\*/);
    if (titleMatch) {
      title = titleMatch[1];
      description = description.replace(`**${title}**`, '');
    }
  }

  const listItems = description.trim().split('*').filter(Boolean).map(item => item.trim());

  return (
    <div className={`${color} p-6 rounded-xl border-2 border-black/10 shadow-lg backdrop-blur-md max-sm:p-4`}>
      <div className="flex items-center mb-4">
        {icon}
        {title && <h3 className="text-2xl font-bold text-black/80 ml-3 max-sm:text-xl">{title}</h3>}
      </div>
      <ul className="space-y-3">
        {listItems.map((item, i) => {
          const itemParts = item.split(/(\*\*.*?\*\*)/g).filter(Boolean);
          return (
            <li key={i} className="flex items-start">
              <span className="font-bold text-lg mr-2 text-black/50">-</span>
              <p className="text-gray-800 leading-relaxed">
                {itemParts.map((part, j) => 
                  part.startsWith('**') && part.endsWith('**') 
                  ? <strong key={j}>{part.slice(2, -2)}</strong> 
                  : part
                )}
              </p>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

const LockedFeature: React.FC = () => (
  <div className="relative text-center bg-gray-400/30 p-8 rounded-xl border-2 border-dashed border-black/20 backdrop-blur-sm max-sm:p-6">
    <div className="absolute inset-0 flex items-center justify-center">
        <Lock size={48} className="text-black/30 max-sm:size-10" />
    </div>
    <div className="blur-[3px]">
      <h3 className="text-2xl font-bold text-black/40 mb-3 max-sm:text-xl">Unlock In-Depth Analysis</h3>
      <ul className="space-y-2 text-left text-black/40 max-sm:text-sm">
        <li>- Competitor breakdown and analysis</li>
        <li>- Actionable marketing strategies</li>
        <li>- Monetization opportunities</li>
      </ul>
    </div>
  </div>
);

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
        const prompt = `Analyze the business or niche: "${searchQuery}". Provide a detailed analysis for the following topics: Market Saturation, Potential for Innovation, and Key Challenges. For each topic, start with a short, bolded title (e.g., **Highly Saturated**), followed by a colon. Then, provide a series of bullet points for the analysis, with each bullet point starting with a '*'. Use bold formatting for any sub-headings inside the bullet points. Separate each main topic with '***'. Do not use any markdown characters like '#'.`;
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

  const topicDetails = [
    { color: 'bg-yellow-200/50', icon: <TrendingUp size={28} className="text-yellow-600" /> },
    { color: 'bg-cyan-200/50', icon: <Zap size={28} className="text-cyan-600" /> },
    { color: 'bg-pink-200/50', icon: <AlertTriangle size={28} className="text-pink-600" /> },
  ];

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

      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-30 backdrop-blur-sm flex items-center justify-center z-50"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 50 }}
              transition={{ type: 'spring', damping: 20, stiffness: 300 }}
              className="bg-gradient-to-br from-white/90 to-white/70 shadow-2xl w-full h-full sm:w-[80vw] sm:max-w-6xl sm:h-auto sm:max-h-[90vh] sm:rounded-2xl sm:border-4 sm:border-black/80 relative flex flex-col"
            >
              <button onClick={closeModal} className="absolute top-4 right-4 z-20 bg-white/50 hover:bg-white/80 border-2 border-black/10 rounded-full p-1 cursor-pointer transition-colors">
                <X size={28} className="text-gray-800" />
              </button>
              
              <header className="p-6 sm:p-8 flex-shrink-0">
                <h2 className="text-4xl sm:text-5xl font-extrabold text-center text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 mb-2 mt-8 sm:mt-0">Unlock Your Next Big Idea</h2>
                <p className="text-center text-gray-600 text-lg sm:text-xl">Here's a glimpse of the market analysis. Create an account to unlock the full report.</p>
              </header>

              <main className="flex-grow overflow-y-auto px-6 sm:px-8 space-y-6">
                {analysisResult.split('***').map((part, index) => (
                  <UnlockedAnalysis 
                    key={index}
                    rawText={part}
                    color={topicDetails[index % topicDetails.length].color}
                    icon={topicDetails[index % topicDetails.length].icon}
                  />
                ))}
                <LockedFeature />
              </main>

              <footer className="flex-shrink-0 p-6 sm:p-8 bg-white/60 backdrop-blur-sm border-t border-gray-200 mt-auto">
                <button onClick={() => window.location.href='/signup'} className="w-full py-5 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold text-xl rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all uppercase tracking-wider">
                  Unlock Full Analysis & 10x Your Ideas
                </button>
              </footer>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
