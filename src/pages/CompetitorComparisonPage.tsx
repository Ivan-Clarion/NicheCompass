import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { ChevronLeft, Zap, CheckCircle, XCircle } from "lucide-react";

// Helper function to generate AI-like comparison data based on the niche
const generateAiData = (report: any, businessName: string, competitor1: string, competitor2: string) => {
  const niche = report?.targetNiche?.toLowerCase() || '';
  let comparisonData: any[] = [];
  let winningStrategy = '';

  if (niche.includes('computer shop') || niche.includes('repair')) {
    comparisonData = [
      { feature: 'Repair Services', [businessName]: 'Component-level repair', [competitor1]: 'Board swaps', [competitor2]: 'Software fixes only' },
      { feature: 'Custom Builds', [businessName]: 'native', [competitor1]: 'Limited options', [competitor2]: 'no' },
      { feature: 'Turnaround Time', [businessName]: '1-2 days', [competitor1]: '3-5 days', [competitor2]: '1 week' },
      { feature: 'Online Store', [businessName]: 'native', [competitor1]: 'native', [competitor2]: 'no' },
      { feature: 'Pricing Model', [businessName]: 'Transparent Parts + Labor', [competitor1]: 'Hourly Rate', [competitor2]: 'Flat Fee' },
      { feature: 'Warranty', [businessName]: '1 year on repairs', [competitor1]: '90 days', [competitor2]: '30 days' },
      { feature: 'Booking Flow', [businessName]: '2-Step', [competitor1]: '5-Step Manual', [competitor2]: '4-Step Standard' },
    ];
    winningStrategy = `Leverage the superior 'Component-level repair' and 'Custom Builds' offerings. Market the fast '1-2 days' turnaround and transparent pricing to build trust. The 1-year warranty is a key differentiator against ${competitor1} and ${competitor2}.`;
  } else if (niche.includes('pet grooming')) {
     comparisonData = [
        { feature: 'Service Model', [businessName]: 'Hybrid Pro', [competitor1]: 'Traditional', [competitor2]: 'SaaS Only' },
        { feature: 'Pricing', [businessName]: 'Flexible Tiered', [competitor1]: 'Fixed High', [competitor2]: 'Monthly Sub' },
        { feature: 'Online Booking', [businessName]: 'Instant AI', [competitor1]: 'Manual Approval', [competitor2]: 'Standard Form' },
        { feature: 'Target Niche', [businessName]: 'Premium Grooming', [competitor1]: 'General Pet Care', [competitor2]: 'Boarding Only' },
        { feature: 'Mobile App', [businessName]: 'native', [competitor1]: 'no', [competitor2]: 'no' },
        { feature: 'AI Insights', [businessName]: 'Real-time Predictive', [competitor1]: 'None', [competitor2]: 'Basic Reports' },
        { feature: 'Booking Flow', [businessName]: '2-Step', [competitor1]: '5-Step Manual', [competitor2]: '4-Step Standard' },
      ];
      winningStrategy = `The analysis indicates a strong market position for ${businessName}. The combination of a native mobile app and a streamlined 2-step AI booking process offers a significant user experience advantage over competitors. This technological edge, coupled with a flexible pricing model, should be the cornerstone of the marketing strategy. Emphasize the convenience and efficiency to attract and retain customers in the premium grooming niche.`;
  } else { // Default/fallback data
    comparisonData = [
      { feature: 'Core Feature A', [businessName]: 'Advanced', [competitor1]: 'Basic', [competitor2]: 'Standard' },
      { feature: 'Pricing', [businessName]: 'Subscription', [competitor1]: 'One-time fee', [competitor2]: 'Freemium' },
      { feature: 'Platform', [businessName]: 'Web & Mobile', [competitor1]: 'Web only', [competitor2]: 'Mobile only' },
      { feature: 'Support', [businessName]: '24/7', [competitor1]: 'Business hours', [competitor2]: 'Email only' },
      { feature: 'Mobile App', [businessName]: 'native', [competitor1]: 'no', [competitor2]: 'no' },
      { feature: 'Unique Selling Point', [businessName]: 'AI-powered', [competitor1]: 'Established Brand', [competitor2]: 'Lowest Cost' },
    ];
    winningStrategy = `Capitalize on the AI-powered USP and the availability of both web and mobile platforms. The 24/7 support is a significant advantage over competitors. Focus marketing on highlighting the advanced features compared to ${competitor1} and the superior platform availability compared to ${competitor2}.`;
  }

  return { comparisonData, winningStrategy };
};

const CompetitorComparisonPage = () => {
  const { reportId } = useParams();
  const navigate = useNavigate();
  const [report, setReport] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchReport = async () => {
      try {
        if (!reportId) {
          throw new Error('Report ID not found');
        }
        const reportRef = doc(db, 'reports', reportId);
        const reportSnap = await getDoc(reportRef);

        if (reportSnap.exists()) {
          setReport(reportSnap.data());
        } else {
          setError('Report not found');
        }
      } catch (err) {
        setError('Failed to fetch report');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchReport();
  }, [reportId]);

  if (loading) {
    return <div className="flex items-center justify-center h-screen">Loading comparison...</div>;
  }

  if (error) {
    return <div className="flex items-center justify-center h-screen text-red-500">{error}</div>;
  }

  const competitor1 = report?.competitorAnalysis?.[0]?.name?.toUpperCase() || 'COMPETITOR 1';
  const competitor2 = report?.competitorAnalysis?.[1]?.name?.toUpperCase() || 'COMPETITOR 2';
  const businessName = report?.businessIdea?.name?.toUpperCase() || 'YOUR STARTUP';

  const { comparisonData, winningStrategy } = generateAiData(report, businessName, competitor1, competitor2);

  return (
    <div className="bg-gray-50 min-h-screen font-sans">
      {/* Header */}
      <header className="bg-white shadow-sm p-4 flex justify-between items-center sticky top-0 z-10">
        <div className="flex items-center">
          <button onClick={() => navigate(`/report/${reportId}`)} className="bg-gray-100 hover:bg-gray-200 text-gray-600 font-bold p-2 rounded-full transition-colors">
            <ChevronLeft size={24} />
          </button>
          <div className="ml-4">
            <h1 className="text-lg font-bold text-gray-800">Competitor Comparison</h1>
            <p className="text-sm text-gray-500">{businessName} vs. Market</p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-4 md:p-8">
        <div className="mb-8 max-w-5xl mx-auto">
          <p className="text-sm text-gray-500">
            Analysis &gt; <span className="font-semibold text-pink-500">Competitor Comparison</span>
          </p>
          <h2 className="text-4xl font-bold text-gray-800 mt-2">{businessName} vs. Market</h2>
          <p className="text-gray-600 mt-2 max-w-2xl">
            AI-powered feature mapping against top-tier competitors in the {report.targetNiche} niche.
          </p>
        </div>

        {/* Comparison Table */}
        <div className="bg-white rounded-2xl shadow-lg p-6 max-w-5xl mx-auto overflow-x-auto">
          <div className="grid grid-cols-4 gap-4 text-center min-w-[800px]">
            <div className="text-left font-semibold text-gray-500 text-sm uppercase p-4">Feature Comparison</div>
            <div className="bg-pink-50 rounded-xl p-4">
                <p className="text-xs font-bold text-pink-500">YOUR STARTUP</p>
                <p className="font-bold text-gray-800">{businessName}</p>
            </div>
            <div className="p-4"><p className="font-bold text-gray-800">{competitor1}</p></div>
            <div className="p-4"><p className="font-bold text-gray-800">{competitor2}</p></div>

            {/* Rows */}
            {comparisonData.map((row, index) => (
                 <div key={index} className="contents">
                    <div className="text-left font-semibold text-gray-700 p-4 flex items-center border-t border-gray-100">{row.feature}</div>
                    <div className="bg-pink-50 rounded-xl p-4 flex items-center justify-center border-t border-transparent">
                        { row[businessName] === 'native' ? <CheckCircle className="text-pink-500"/> :
                          row[businessName] === 'Instant AI' ? <button className="bg-pink-500 text-white text-sm font-semibold py-1 px-3 rounded-full flex items-center"><Zap size={14} className="mr-1"/> Instant AI</button> :
                           <span className={`font-semibold ${row[businessName] && row[businessName].includes('Step') ? 'text-pink-500' : 'text-gray-800'}`}>{row[businessName] && row[businessName].includes('Step') ? <><span className="text-4xl">{row[businessName].split('-')[0]}</span>-Step<p className="text-xs font-light">OPTIMIZED</p></> : row[businessName]}</span>
                        }
                    </div>
                    <div className="p-4 flex items-center justify-center text-gray-600 border-t border-gray-100">{row[competitor1] === 'no' ? <XCircle className="text-gray-400"/> : row[competitor1]}</div>
                    <div className="p-4 flex items-center justify-center text-gray-600 border-t border-gray-100">{row[competitor2] === 'no' ? <XCircle className="text-gray-400"/> : row[competitor2]}</div>
                </div>
            ))}
          </div>
        </div>

        {/* Winning Strategy */}
         <div className="mt-8 bg-pink-50 border-l-4 border-pink-500 rounded-r-lg p-6 flex items-start shadow-md max-w-5xl mx-auto">
            <div className="flex-shrink-0 bg-white p-2 rounded-full mr-4">
                <Zap size={24} className="text-pink-500" />
            </div>
            <div>
                <h3 className="font-bold text-lg text-gray-800">AI-Generated Winning Strategy</h3>
                <p className="text-gray-600 mt-1">
                    {winningStrategy}
                </p>
            </div>
        </div>
      </main>
    </div>
  );
};

export default CompetitorComparisonPage;
