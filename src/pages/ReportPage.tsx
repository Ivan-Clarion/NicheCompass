import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth } from '../lib/useAuth';
import { ChevronLeft, Download, Sparkles, Lightbulb, Loader2, AlertTriangle, MessageSquare } from 'lucide-react';

// A generic persona icon as a fallback if images are not in the data
const PersonaIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
      <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
    </svg>
);


const ReportPage = () => {
  const { reportId } = useParams<{ reportId: string }>();
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();

  const [report, setReport] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (authLoading) {
      return; // Wait for auth state
    }
    if (!user) {
      navigate('/login');
      return;
    }
    if (!reportId) {
      setError('No report ID specified.');
      setLoading(false);
      return;
    }

    const fetchReport = async () => {
      try {
        const reportRef = doc(db, 'reports', reportId);
        const reportSnap = await getDoc(reportRef);

        if (reportSnap.exists()) {
          const reportData = reportSnap.data();
          if (reportData.userId === user.uid) {
            setReport({ id: reportSnap.id, ...reportData });
          } else {
            setError('Access Denied. You do not have permission to view this report.');
          }
        } else {
          setError('This report could not be found.');
        }
      } catch (err) {
        console.error("Error fetching report:", err);
        setError('An error occurred while fetching the report.');
      } finally {
        setLoading(false);
      }
    };

    fetchReport();
  }, [reportId, user, authLoading, navigate]);

  if (loading || authLoading) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-gray-50">
        <Loader2 className="h-8 w-8 animate-spin text-gray-500" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex h-screen flex-col items-center justify-center bg-gray-50 p-4 text-center">
        <AlertTriangle className="h-12 w-12 text-red-500" />
        <h2 className="mt-4 text-2xl font-bold text-gray-800">An Error Occurred</h2>
        <p className="mt-2 text-gray-600">{error}</p>
        <button
          onClick={() => navigate('/dashboard')}
          className="mt-6 rounded-lg bg-pink-500 px-4 py-2 text-white shadow-md hover:bg-pink-600"
        >
          Go to Dashboard
        </button>
      </div>
    );
  }

  if (!report) {
    return (
       <div className="flex h-screen flex-col items-center justify-center bg-gray-50 p-4 text-center">
        <AlertTriangle className="h-12 w-12 text-yellow-500" />
        <h2 className="mt-4 text-2xl font-bold text-gray-800">Report Not Found</h2>
        <p className="mt-2 text-gray-600">The report you are looking for does not exist or you don't have permission to view it.</p>
        <button
          onClick={() => navigate('/dashboard')}
          className="mt-6 rounded-lg bg-pink-500 px-4 py-2 text-white shadow-md hover:bg-pink-600"
        >
          Go to Dashboard
        </button>
      </div>
    );
  }

  const painPoints = report.validatedPainPoints || [];

  return (
    <div className="bg-white min-h-screen">
      <header className="flex items-center justify-between p-4 border-b sticky top-0 bg-white/80 backdrop-blur-sm z-10">
        <div className="flex items-center min-w-0">
          <button onClick={() => navigate(-1)} className="p-2 rounded-full hover:bg-gray-100 flex-shrink-0">
            <ChevronLeft className="h-6 w-6 text-gray-500" />
          </button>
          <div className="ml-4 truncate">
            <h1 className="text-lg font-bold truncate">{report.outputType} Report</h1>
            <p className="text-sm text-gray-500 truncate">{report.businessIdea?.name} in {report.targetLocation}</p>
          </div>
        </div>
        <button className="bg-pink-500 text-white flex items-center px-4 py-2 rounded-lg shadow-md hover:bg-pink-600 transition-colors flex-shrink-0 ml-4">
          <Download size={16} className="mr-2" />
          Export PDF
        </button>
      </header>

      <main className="p-4 md:p-8">
        <section className="bg-purple-100 rounded-2xl p-6 relative shadow-lg">
          <div className="flex justify-between items-start">
            <div>
              <div className="flex items-center mb-4 flex-wrap">
                <span className="bg-purple-200 text-purple-800 text-xs font-bold px-3 py-1 rounded-full">{report.outputType?.toUpperCase() || 'PROPOSED BUSINESS IDEA'}</span>
                 {report.aiConfidence && (
                    <span className="ml-0 sm:ml-4 mt-2 sm:mt-0 flex items-center text-sm text-purple-800 font-semibold">
                        <Sparkles size={16} className="mr-2 text-purple-500" />
                        AI Confidence: {Math.round(report.aiConfidence * 100)}%
                    </span>
                 )}
              </div>
              <h2 className="text-4xl font-bold text-gray-800 mb-2">{report.businessIdea?.name || 'Untitled Idea'}</h2>
              <p className="text-gray-600 max-w-lg">
                {report.businessIdea?.description || 'No description provided.'}
              </p>
            </div>
            <div className="bg-white p-4 rounded-full shadow-md hidden md:block">
                <Lightbulb className="h-8 w-8 text-purple-500" />
            </div>
          </div>
        </section>

        {painPoints.length > 0 && (
          <section className="mt-8">
            <h3 className="text-xl font-bold flex items-center text-gray-800 mb-4">
               <MessageSquare className="h-6 w-6 mr-2 text-green-500" />
               Validated Local Pain Points
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {painPoints.map((painPoint: any, index: number) => (
                <div key={index} className="bg-green-50 border border-green-200 rounded-2xl p-6">
                  <div className="flex items-start">
                      {painPoint.persona?.avatar ? (
                        <img src={painPoint.persona.avatar} alt={painPoint.persona.name} className="w-12 h-12 rounded-full mr-4 object-cover" />
                      ) : <div className="mr-4 flex-shrink-0"><PersonaIcon /></div>}
                      <div>
                          <p className="font-bold text-gray-800">{painPoint.persona?.name || 'Anonymous'}</p>
                          <p className="text-sm text-gray-600">{painPoint.persona?.description || 'Local Resident'}</p>
                      </div>
                  </div>
                  <p className="text-gray-700 mt-4 text-lg">"{painPoint.quote}"</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
};

export default ReportPage;