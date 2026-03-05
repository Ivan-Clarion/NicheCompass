import { useLocation, useNavigate } from 'react-router-dom';
import { ChevronLeft, Building, Zap, XCircle, Star, ArrowRight } from 'lucide-react';
import { useState } from 'react';

const CompetitorAnalysisPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { competitor, reportId } = location.state || {};
  const [followUpPrompt, setFollowUpPrompt] = useState('');

  return (
    <div className="bg-gray-50 min-h-screen font-sans">
      <header className="bg-white shadow-sm p-4 flex items-center sticky top-0 z-10">
        <button onClick={() => navigate(`/report/${reportId}`)} className="bg-gray-100 hover:bg-gray-200 text-gray-600 font-bold p-2 rounded-full transition-colors">
          <ChevronLeft size={24} />
        </button>
        <div className="ml-4">
          <h1 className="text-lg font-bold text-gray-800">Competitor Analysis</h1>
          <p className="text-sm text-gray-500">{competitor?.name}</p>
        </div>
      </header>

      <main className="p-8 space-y-6">
        {competitor && (
          <>
            {/* Business Model Card */}
            <div className="bg-yellow-100 border-l-4 border-yellow-400 rounded-r-lg p-6 shadow-md">
              <div className="flex items-center mb-2">
                <div className="bg-yellow-200 p-2 rounded-full mr-4">
                  <Building size={24} className="text-yellow-600" />
                </div>
                <h3 className="font-bold text-lg text-yellow-800">Business Model</h3>
              </div>
              <p className="text-gray-700 ml-12">
                {competitor.businessModel}
              </p>
            </div>

            {/* Core Strength Card */}
            <div className="bg-green-100 border-l-4 border-green-400 rounded-r-lg p-6 shadow-md">
              <div className="flex items-center mb-2">
                <div className="bg-green-200 p-2 rounded-full mr-4">
                  <Zap size={24} className="text-green-600" />
                </div>
                <h3 className="font-bold text-lg text-green-800">Core Strength</h3>
              </div>
              <p className="text-gray-700 ml-12">
                {competitor.coreStrength}
              </p>
            </div>

            {/* Gap/Weakness Card */}
            <div className="bg-pink-100 border-l-4 border-pink-400 rounded-r-lg p-6 shadow-md">
              <div className="flex items-center mb-2">
                <div className="bg-pink-200 p-2 rounded-full mr-4">
                  <XCircle size={24} className="text-pink-600" />
                </div>
                <h3 className="font-bold text-lg text-pink-800">Gap/Weakness</h3>
              </div>
              <p className="text-gray-700 ml-12">
                {competitor.weakness}
              </p>
            </div>

            {/* Market Positioning Card */}
            <div className="bg-blue-100 border-l-4 border-blue-400 rounded-r-lg p-6 shadow-md">
              <div className="flex items-center mb-2">
                <div className="bg-blue-200 p-2 rounded-full mr-4">
                  <Star size={24} className="text-blue-600" />
                </div>
                <h3 className="font-bold text-lg text-blue-800">Market Positioning</h3>
              </div>
              <p className="text-gray-700 ml-12">
                {competitor.marketPositioning}
              </p>
            </div>
          </>
        )}

        <div className="pt-4">
          <button 
            onClick={() => navigate('/competitor-comparison')} 
            className="w-full bg-pink-500 text-white font-bold py-3 px-4 rounded-xl flex items-center justify-center hover:bg-pink-600 transition-colors shadow-lg"
          >
            Compare with my Idea
            <ArrowRight size={20} className="ml-2" />
          </button>
        </div>
      </main>
        <footer className="sticky bottom-0 w-full py-4 bg-gray-50">
         <div className="bg-white border-2 border-gray-200 rounded-full p-2 flex items-center max-w-3xl mx-auto shadow-lg">
            <input type="text" placeholder="Ask a follow-up about this competitor..." className="w-full bg-transparent focus:outline-none text-gray-600 placeholder-gray-500 px-4" value={followUpPrompt} onChange={(e) => setFollowUpPrompt(e.target.value)} />
            <button className="bg-pink-500 text-white p-3 rounded-full hover:bg-pink-600 transition-colors">
                <ArrowRight size={20}/>
            </button>
          </div>
      </footer>
    </div>
  );
};

export default CompetitorAnalysisPage;
