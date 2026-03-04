import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Zap, CheckCircle, XCircle } from "lucide-react";

const CompetitorComparisonPage = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-gray-50 min-h-screen font-sans">
      {/* Header */}
      <header className="bg-white shadow-sm p-4 flex justify-between items-center">
        <div className="flex items-center">
          <button onClick={() => navigate('/saved-reports')} className="bg-gray-100 hover:bg-gray-200 text-gray-600 font-bold p-2 rounded-full transition-colors">
            <ChevronLeft size={24} />
          </button>
          <div className="ml-4">
            <h1 className="text-lg font-bold text-gray-800">Competitor Comparison</h1>
            <p className="text-sm text-gray-500">GroomGo vs. Market</p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-8">
        <div className="mb-8">
          <p className="text-sm text-gray-500">
            Analysis &gt; <span className="font-semibold text-pink-500">Competitor Comparison</span>
          </p>
          <h2 className="text-4xl font-bold text-gray-800 mt-2">GroomGo vs. Market</h2>
          <p className="text-gray-600 mt-2 max-w-2xl">
            Comprehensive feature mapping against top-tier competitors in the grooming niche.
          </p>
        </div>

        {/* Comparison Table */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="grid grid-cols-4 gap-4 text-center">
            <div className="text-left font-semibold text-gray-500 text-sm uppercase">Feature Comparison</div>
            <div className="bg-pink-50 rounded-xl p-4">
                <p className="text-xs font-bold text-pink-500">YOUR STARTUP</p>
                <p className="font-bold text-gray-800">GROOMGO</p>
            </div>
            <div className="p-4"><p className="font-bold text-gray-800">PAW-SOME SPA</p></div>
            <div className="p-4"><p className="font-bold text-gray-800">CONDOPETS</p></div>

            {/* Rows */}
            {[ 
              { feature: 'Service Model', groomgo: 'Hybrid Pro', pawso: 'Traditional', condo: 'SaaS Only' },
              { feature: 'Pricing', groomgo: 'Flexible Tiered', pawso: 'Fixed High', condo: 'Monthly Sub' },
              { feature: 'Online Booking', groomgo: 'Instant AI', pawso: 'Manual Approval', condo: 'Standard Form' },
              { feature: 'Target Niche', groomgo: 'Premium Grooming', pawso: 'General Pet Care', condo: 'Boarding Only' },
              { feature: 'Mobile App', groomgo: 'native', pawso: 'no', condo: 'no' },
              { feature: 'AI Insights', groomgo: 'Real-time Predictive', pawso: 'None', condo: 'Basic Reports' },
              { feature: 'Booking Flow', groomgo: '2-Step', pawso: '5-Step Manual', condo: '4-Step Standard' },
            ].map((row, index) => (
                 <>
                    <div key={index} className="text-left font-semibold text-gray-700 p-4 flex items-center">{row.feature}</div>
                    <div className="bg-pink-50 rounded-xl p-4 flex items-center justify-center">
                        { row.groomgo === 'native' ? <CheckCircle className="text-pink-500"/> : 
                          row.groomgo === 'Instant AI' ? <button className="bg-pink-500 text-white text-sm font-semibold py-1 px-3 rounded-full flex items-center"><Zap size={14} className="mr-1"/> Instant AI</button> : 
                           <span className={`font-semibold ${row.groomgo.includes('Step') ? 'text-pink-500 text-2xl' : 'text-gray-800'}`}>{row.groomgo.includes('Step') ? <><span className="text-4xl">{row.groomgo.split('-')[0]}</span>-Step<p className="text-xs font-light">OPTIMIZED</p></> : row.groomgo}</span>
                        }
                    </div>
                    <div className="p-4 flex items-center justify-center text-gray-600">{row.pawso === 'no' ? <XCircle className="text-gray-400"/> : row.pawso}</div>
                    <div className="p-4 flex items-center justify-center text-gray-600">{row.condo === 'no' ? <XCircle className="text-gray-400"/> : row.condo}</div>
                </>
            ))}
          </div>
        </div>

        {/* Winning Strategy */}
         <div className="mt-8 bg-pink-50 border-l-4 border-pink-500 rounded-r-lg p-6 flex items-start shadow-md">
            <div className="flex-shrink-0 bg-white p-2 rounded-full mr-4">
                <Zap size={24} className="text-pink-500" />
            </div>
            <div>
                <h3 className="font-bold text-lg text-gray-800">Winning Strategy</h3>
                <p className="text-gray-600 mt-1">
                    GroomGo holds a significant technical advantage with the <span className="text-pink-500 font-semibold">Native App</span> and <span className="text-pink-500 font-semibold">2-Step AI Booking</span>. Marketing efforts should heavily emphasize the reduction in friction for the pet owner compared to Paw-some Spa's manual process.
                </p>
            </div>
        </div>
      </main>
    </div>
  );
};

export default CompetitorComparisonPage;