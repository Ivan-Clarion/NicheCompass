import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { ChevronLeft, FileText, Bot, TrendingUp, Users, DollarSign, ChevronDown, ChevronUp, ArrowRight } from 'lucide-react';

// Dummy persona data - can be expanded or fetched
const personas = [
  { name: 'Mark, 32', role: 'Dog Owner', pets: '2 pets' },
  { name: 'Sarah, 28', role: 'Cat Owner', pets: '1 pet' },
  { name: 'Javy, 35', role: 'Golden Retriever Owner', pets: '1 pet' },
  { name: 'Lena, 41', role: 'Multi-pet household', pets: '3+ pets' },
  { name: 'Carlos, 25', role: 'New Pet Parent', pets: '1 pet' },
];

const LetterAvatar = ({ name, index }) => {
    const colors = ['bg-blue-300', 'bg-green-300', 'bg-yellow-300', 'bg-purple-300', 'bg-pink-300'];
    const color = colors[index % colors.length];
    const letter = name ? name[0].toUpperCase() : '?';

    return (
        <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-gray-700 text-xl ${color}`}>
            {letter}
        </div>
    );
}

const ReportSkeleton = () => (
    <div className="bg-gray-50 min-h-screen font-sans">
         <header className="bg-white shadow-sm p-4 flex items-center justify-between sticky top-0 z-20">
            <div className="h-8 w-8 bg-gray-200 rounded-full"></div>
            <div className="flex flex-col items-center">
                <div className="h-6 w-40 bg-gray-200 rounded-md mb-1"></div>
                <div className="h-4 w-32 bg-gray-200 rounded-md"></div>
            </div>
            <div className="h-10 w-44 bg-gray-200 rounded-full"></div>
        </header>
        <main className="p-4 md:p-8 animate-pulse">
            <div className="max-w-5xl mx-auto">
                <div className="bg-gray-200 rounded-2xl h-48 mb-8"></div>
                <div className="mb-8">
                    <div className="h-8 w-64 bg-gray-200 rounded-md mb-4"></div>
                    <div className="grid md:grid-cols-3 gap-6">
                        <div className="bg-gray-200 rounded-2xl h-40"></div>
                        <div className="bg-gray-200 rounded-2xl h-40"></div>
                        <div className="bg-gray-200 rounded-2xl h-40"></div>
                    </div>
                </div>
                <div className="grid md:grid-cols-2 gap-8">
                    <div>
                        <div className="h-8 w-56 bg-gray-200 rounded-md mb-4"></div>
                        <div className="bg-gray-200 rounded-2xl h-32 mb-6"></div>
                        <div className="bg-gray-200 rounded-2xl h-32"></div>
                    </div>
                    <div>
                        <div className="h-8 w-64 bg-gray-200 rounded-md mb-4"></div>
                        <div className="bg-gray-200 rounded-xl h-20 mb-4"></div>
                        <div className="bg-gray-200 rounded-xl h-20 mb-4"></div>
                        <div className="bg-gray-200 rounded-xl h-20"></div>
                    </div>
                </div>
            </div>
        </main>
    </div>
);

const ReportDetailsPage = () => {
  const { reportId } = useParams();
  const navigate = useNavigate();
  const [report, setReport] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isPainPointsExpanded, setIsPainPointsExpanded] = useState(false);

  useEffect(() => {
    const fetchReport = async () => {
      try {
        if (!reportId) {
          throw new Error('Report ID not found');
        }
        const reportRef = doc(db, 'reports', reportId);
        const reportSnap = await getDoc(reportRef);

        if (reportSnap.exists()) {
          setTimeout(() => {
            setReport(reportSnap.data());
            setLoading(false);
          }, 1500);
        } else {
          setError('Report not found');
          setLoading(false);
        }
      } catch (err) {
        setError('Failed to fetch report');
        console.error(err);
        setLoading(false);
      }
    };

    fetchReport();
  }, [reportId]);

  if (loading) {
    return <ReportSkeleton />;
  }

  if (error) {
    return <div className="flex items-center justify-center h-screen text-red-500">{error}</div>;
  }
  
  const displayedPainPoints = isPainPointsExpanded ? report.userPainPoints : report.userPainPoints.slice(0, 3);

  return (
    <div className="bg-gray-50 min-h-screen font-sans">
      <header className="bg-white shadow-sm p-4 flex items-center justify-between sticky top-0 z-20">
         <button onClick={() => navigate('/dashboard')} className="p-2 rounded-full hover:bg-gray-100">
          <ChevronLeft size={24} className="text-gray-600" />
        </button>
        <div className="text-center">
            <h1 className="text-lg font-bold text-gray-800">Market Gap Report</h1>
            <p className="text-sm text-gray-500">{report.targetNiche} in {report.targetLocation}</p>
        </div>
        <button className="bg-pink-500 text-white font-bold px-4 py-2 rounded-full hover:bg-pink-600 transition-colors flex items-center gap-2">
            <FileText size={16} />
            Export PDF Blueprint
        </button>
      </header>

      <main className="p-4 md:p-8">
        {report && (
            <div className="max-w-5xl mx-auto">
                
                <div className="bg-purple-50 border-2 border-purple-200 rounded-2xl p-8 mb-8 shadow-lg text-center relative overflow-hidden">
                    <div className="absolute -top-2 -right-2 bg-purple-200 text-purple-800 text-xs font-bold px-3 py-1 rounded-bl-lg">PROPOSED BUSINESS IDEA</div>
                    <div className="absolute top-4 left-4 bg-purple-100 text-purple-700 text-sm font-semibold px-3 py-1 rounded-full flex items-center gap-2"><Bot size={16} /> AI Confidence: 94%</div>
                    <div className="absolute top-1/2 -translate-y-1/2 right-8 bg-purple-500/10 text-purple-600 p-4 rounded-full"><Users size={32} /></div>
                    <h2 className="text-4xl font-bold text-gray-800 mb-3 mt-8">{report.businessIdea.name}</h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">{report.businessIdea.description}</p>
                </div>

                <div className="mb-8">
                    <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2"><TrendingUp className="text-green-500"/> Validated Local Pain Points</h3>
                    <div className="grid md:grid-cols-3 gap-6">
                        {displayedPainPoints.map((item: any, index: number) => (
                           <div key={index} className="bg-green-100/60 border-2 border-green-200/80 rounded-2xl p-5 shadow-md flex flex-col">
                               <div className="flex items-center mb-3">
                                   <LetterAvatar name={personas[index % personas.length].name} index={index} />
                                   <div className="ml-4">
                                       <p className="font-bold text-green-900">{personas[index % personas.length].name}</p>
                                       <p className="text-sm text-green-700">{personas[index % personas.length].role} • {personas[index % personas.length].pets}</p>
                                   </div>
                               </div>
                               <p className="text-green-800 bg-white/50 p-4 rounded-lg flex-grow">"{item.painPoint}"</p>
                           </div>
                        ))}
                    </div>
                    {report.userPainPoints.length > 3 && (
                        <div className="text-center mt-6">
                            <button onClick={() => setIsPainPointsExpanded(!isPainPointsExpanded)} className="bg-white border-2 border-gray-200 px-6 py-3 rounded-full font-bold text-gray-700 hover:bg-gray-100 flex items-center gap-2 mx-auto">
                                {isPainPointsExpanded ? 'View Less' : 'View All Pain Points'}
                                {isPainPointsExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                            </button>
                        </div>
                    )}
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    <div>
                        <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2"><Users className="text-yellow-500"/> A Local Market Gaps</h3>
                        <div className="space-y-6">
                            {report.competitorAnalysis.map((item: any, index: number) => (
                                <div key={index} className="bg-yellow-100/60 border-2 border-yellow-200/80 rounded-2xl p-5 shadow-md">
                                    <h4 className="font-bold text-yellow-900 text-lg mb-2">{item.name}</h4>
                                    <p className="text-yellow-800"><strong className="text-yellow-900">Weakness:</strong> {item.weakness}</p>
                                </div>
                            ))}
                        </div>
                        <div className="flex items-center gap-4 mt-6">
                            <button onClick={() => navigate(`/similar-businesses/${reportId}`)} className="bg-yellow-500 text-white font-bold px-4 py-3 rounded-full hover:bg-yellow-600 flex items-center gap-2">
                                View Similar Businesses <ArrowRight size={20} />
                            </button>
                            <button onClick={() => navigate(`/competitor-comparison/${reportId}`)} className="bg-gray-800 text-white font-bold px-4 py-3 rounded-full hover:bg-black flex items-center gap-2">
                                Competitor Analysis
                            </button>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2"><DollarSign className="text-blue-500"/> Recommended Action Plan</h3>
                        <div className="space-y-4">
                            {report.recommendedActionPlan.map((item: any, index: number) => (
                                <div key={index} className="bg-blue-100/60 border-2 border-blue-200/80 rounded-xl p-4 flex items-center gap-4 shadow-md">
                                    <div className="bg-white p-3 rounded-full text-blue-600"><FileText size={20}/></div>
                                    <div>
                                        <h4 className="font-bold text-blue-900">{item.step}</h4>
                                        <p className="text-sm text-blue-700">{item.details}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        )}
      </main>
    </div>
  );
};

export default ReportDetailsPage;
