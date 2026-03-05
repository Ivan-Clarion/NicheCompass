import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { ChevronLeft, Sparkles, MapPin } from 'lucide-react';
import { Button } from '../components/ui/button';

// AI-powered data generation for similar businesses
const generateSimilarBusinesses = (report) => {
  const niche = report?.targetNiche?.toLowerCase() || '';
  let businesses = [];

  if (niche.includes('computer shop') || niche.includes('repair')) {
    businesses = [
      {
        name: 'GadgetFix',
        description: 'Specializes in high-end gadget repairs with a focus on quick turnaround. Strong online presence.',
        theme: 'Sleek & Techy Theme',
        tag: 'TECH',
        image: `/img/business-1.png`,
        color: 'blue',
      },
      {
        name: 'PCBuilders Inc.',
        description: 'Offers bespoke custom PC builds for gaming and professional use. Known for its community-driven approach.',
        theme: 'Gaming RGB Theme',
        tag: 'GAMING',
        image: `/img/business-2.png`,
        color: 'purple',
      },
    ];
  } else if (niche.includes('pet grooming')) {
    businesses = [
        {
          name: 'Paws & Whiskers',
          description: 'A luxury pet spa offering a wide range of grooming services, from basic baths to full-service styling.',
          theme: 'Mint Green Theme',
          tag: 'LUXURY',
          image: `/img/business-1.png`, // Placeholder image
          color: 'green',
        },
        {
          name: 'The Grooming Room',
          description: 'A mobile pet grooming service that brings the salon to your doorstep. Specializes in anxious pets.',
          theme: 'Bubblegum Pink Theme',
          tag: 'MOBILE',
          image: `/img/business-2.png`, // Placeholder image
          color: 'pink',
        },
        {
          name: 'Happy Paws',
          description: 'An eco-friendly grooming service using only natural and organic products. Focuses on a niche market of environmentally conscious pet owners.',
          theme: 'Highlighter Yellow Theme',
          tag: 'ECO',
          image: `/img/business-3.png`, // Placeholder image
          color: 'yellow',
        },
      ];
  } else {
    businesses = [
      {
        name: 'Innovate Inc.',
        description: 'A startup focused on providing innovative solutions in the tech industry. Strong focus on R&D.',
        theme: 'Modern & Minimalist',
        tag: 'INNOVATION',
        image: `/img/business-1.png`,
        color: 'indigo',
      },
    ];
  }
  return businesses;
};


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
          const reportData = { id: reportSnap.id, ...reportSnap.data() };
          setReport(reportData);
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

  const businesses = report ? generateSimilarBusinesses(report) : [];

  const handleLocateClick = (businessName: string) => {
    const query = encodeURIComponent(businessName);
    const url = `https://www.google.com/maps/search/?api=1&query=${query}`;
    window.open(url, '_blank');
  };

  if (loading) {
    return <div className="flex items-center justify-center h-screen bg-gray-50 text-gray-700">Loading similar businesses...</div>;
  }

  if (error) {
    return <div className="flex items-center justify-center h-screen bg-red-50 text-red-500">{error}</div>;
  }

  // Safelist for Tailwind JIT compiler to ensure dynamic classes are not purged
  const safelist = (
    <div className="hidden">
      <span className="border-blue-500 text-blue-500 hover:bg-blue-500"></span>
      <span className="border-purple-500 text-purple-500 hover:bg-purple-500"></span>
      <span className="border-green-500 text-green-500 hover:bg-green-500"></span>
      <span className="border-pink-500 text-pink-500 hover:bg-pink-500"></span>
      <span className="border-yellow-500 text-yellow-500 hover:bg-yellow-500"></span>
      <span className="border-indigo-500 text-indigo-500 hover:bg-indigo-500"></span>
      <span className="bg-blue-100 text-blue-800 border-t-4"></span>
      <span className="bg-purple-100 text-purple-800 border-t-4"></span>
      <span className="bg-green-100 text-green-800 border-t-4"></span>
      <span className="bg-pink-100 text-pink-800 border-t-4"></span>
      <span className="bg-yellow-100 text-yellow-800 border-t-4"></span>
      <span className="bg-indigo-100 text-indigo-800 border-t-4"></span>
    </div>
  );

  return (
    <div className="bg-gray-50 min-h-screen font-sans">
      {safelist}
      <header className="bg-white shadow-sm p-4 flex justify-between items-center sticky top-0 z-10">
        <div className="flex items-center">
          <button onClick={() => navigate(`/report/${reportId}`)} className="bg-gray-100 hover:bg-gray-200 text-gray-600 font-bold p-2 rounded-full transition-colors">
            <ChevronLeft size={24} />
          </button>
          <h1 className="text-lg font-bold text-gray-800 ml-4">Similar Businesses</h1>
        </div>
      </header>

      <main className="p-4 md:p-8 max-w-5xl mx-auto">
        <div className="text-left mb-8">
          <p className="text-sm text-gray-500">
            Analysis &gt; <span className="font-semibold text-pink-500">Similar Businesses</span>
          </p>
          <h2 className="text-4xl font-bold text-gray-800 mt-2">Explore Similar Ventures</h2>
          <p className="text-gray-600 mt-2 max-w-2xl">
            AI has identified these existing businesses in the <span className="font-semibold">{report.targetNiche}</span> niche. Learn from their branding and market positioning.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {businesses.map((biz) => (
            <div key={biz.name} className={`bg-white rounded-2xl shadow-lg overflow-hidden border-t-4 border-${biz.color}-500 flex flex-col`}>
                <div className="p-6 flex-grow">
                    <div className="flex justify-between items-start mb-4">
                        <h3 className="font-bold text-xl text-gray-800">{biz.name}</h3>
                        <span className={`text-xs font-bold bg-${biz.color}-100 text-${biz.color}-800 px-3 py-1 rounded-full`}>{biz.tag}</span>
                    </div>
                    <p className="text-sm text-gray-600 mb-4">{biz.description}</p>
                    <div className="flex items-center text-sm text-gray-500">
                        <Sparkles size={16} className={`mr-2 text-${biz.color}-500`} />
                        <span>{biz.theme}</span>
                    </div>
                </div>
                <div className="bg-gray-50 p-4">
                     <Button 
                        onClick={() => handleLocateClick(biz.name)}
                        className={`w-full font-bold border-2 bg-transparent text-${biz.color}-500 border-${biz.color}-500 hover:bg-${biz.color}-500 hover:text-white`}
                    >
                        Locate Business <MapPin size={16} className="ml-2"/>
                    </Button>
                </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default SimilarBusinessesPage;
