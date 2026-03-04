import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Building, Zap, XCircle, Star, ArrowRight } from 'lucide-react';

const CompetitorAnalysisPage = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-gray-50 min-h-screen font-sans">
      <header className="bg-white shadow-sm p-4 flex items-center sticky top-0 z-10">
        <button onClick={() => navigate('/similar-businesses')} className="bg-gray-100 hover:bg-gray-200 text-gray-600 font-bold p-2 rounded-full transition-colors">
          <ChevronLeft size={24} />
        </button>
        <div className="ml-4">
          <h1 className="text-lg font-bold text-gray-800">Competitor Analysis</h1>
          <p className="text-sm text-gray-500">CondoPets</p>
        </div>
      </header>

      <main className="p-8 space-y-6">
        {/* Business Model Card */}
        <div className="bg-yellow-100 border-l-4 border-yellow-400 rounded-r-lg p-6 shadow-md">
          <div className="flex items-center mb-2">
            <div className="bg-yellow-200 p-2 rounded-full mr-4">
              <Building size={24} className="text-yellow-600" />
            </div>
            <h3 className="font-bold text-lg text-yellow-800">Business Model</h3>
          </div>
          <p className="text-gray-700 ml-12">
            CondoPets operates on a B2B2C model, partnering with residential buildings to offer grooming as an amenity. This creates a captive audience and reduces marketing costs.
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
            The primary strength is hyper-specialization in the condo market. This focus allows them to tailor services and marketing directly to high-density residential areas, creating a strong moat.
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
            The model is dependent on partnerships with building management, which can be slow to acquire and create a bottleneck for growth. They are also vulnerable to competition from mobile groomers.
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
            CondoPets positions itself as a premium, convenient service for busy professionals in urban areas. The branding emphasizes exclusivity and integration with the luxury condo lifestyle.
          </p>
        </div>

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
    </div>
  );
};

export default CompetitorAnalysisPage;
