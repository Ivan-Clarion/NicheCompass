import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { ChevronLeft, Search, Sparkles } from 'lucide-react';

const SimilarBusinessesPage = () => {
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

  const businesses = report?.competitorAnalysis.map((competitor, index) => {
    const colors = ['green', 'pink', 'yellow'];
    const tags = ['LUXURY', 'MOBILE', 'NICHE'];
    const themes = ['Mint Green Theme', 'Bubblegum Pink Theme', 'Highlighter Yellow Theme'];
    
    return {
      name: competitor.name,
      description: competitor.weakness, 
      theme: themes[index % themes.length],
      tag: tags[index % tags.length],
      image: `/img/business-${index + 1}.png`, 
      color: colors[index % colors.length],
      path: `/competitor-analysis/${reportId}`,
    };
  }) || [];

  if (loading) {
    return <div className="flex items-center justify-center h-screen">Loading businesses...</div>;
  }

  if (error) {
    return <div className="flex items-center justify-center h-screen text-red-500">{error}</div>;
  }

  return (
    <div className="bg-gray-50 min-h-screen font-sans">
      <header className="bg-white shadow-sm p-4 flex items-center sticky top-0 z-10">
        <button onClick={() => navigate(`/report/${reportId}`)} className="bg-gray-100 hover:bg-gray-200 text-gray-600 font-bold p-2 rounded-full transition-colors">
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-lg font-bold text-gray-800 mx-auto">Similar Businesses</h1>
        <div className="w-8"></div>
      </header>

      <main className="p-4 md:p-8 max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <button className="bg-pink-500 text-white font-semibold py-2 px-4 rounded-full inline-flex items-center shadow-md cursor-default">
            <Search size={16} className="mr-2" />
            Niche: {report.targetNiche}
          </button>
        </div>

        <div className="space-y-6">
          {businesses.map((biz) => (
            <div key={biz.name} className={`bg-${biz.color}-100 p-4 rounded-2xl shadow-md flex flex-col sm:flex-row items-center`}>
              <img src={biz.image} alt={biz.name} className="w-32 h-32 rounded-lg mr-0 sm:mr-6 mb-4 sm:mb-0"/>
              <div className="flex-grow w-full">
                <div className="flex justify-between items-start">
                    <div>
                        <h2 className="font-bold text-lg text-gray-800">{biz.name}</h2>
                        <p className="text-sm text-gray-600 mt-1">{biz.description}</p>
                    </div>
                    <span className={`text-xs font-bold bg-${biz.color}-200 text-${biz.color}-800 px-2 py-1 rounded-full`}>{biz.tag}</span>
                </div>
                <div className="flex justify-between items-end mt-4">
                    <div className="flex items-center text-sm text-gray-500">
                        <Sparkles size={16} className={`mr-2 text-${biz.color}-500`} />
                        <span>{biz.theme}</span>
                    </div>
                    <button 
                        onClick={() => navigate(biz.path)}
                        className={`bg-${biz.color}-500 text-white font-bold py-2 px-6 rounded-lg hover:bg-${biz.color}-600 transition-colors flex items-center`}
                    >
                        View Business
                    </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default SimilarBusinessesPage;
