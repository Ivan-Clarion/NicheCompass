import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { model } from '../lib/gemini';
import { ChevronLeft, Sparkles, MapPin, BrainCircuit } from 'lucide-react';
import { Button } from '../components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';

const SimilarBusinessesPage = () => {
  const { reportId } = useParams();
  const navigate = useNavigate();
  const [report, setReport] = useState<any>(null);
  const [similarBusinesses, setSimilarBusinesses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchReportAndGenerate = async () => {
      try {
        if (!reportId) throw new Error('Report ID not found');

        const reportRef = doc(db, 'reports', reportId);
        const reportSnap = await getDoc(reportRef);

        if (reportSnap.exists()) {
          const reportData = { id: reportSnap.id, ...reportSnap.data() };
          setReport(reportData);

          if (reportData.similarBusinesses) {
            setSimilarBusinesses(reportData.similarBusinesses);
          } else {
            const prompt = `
              Based on the following business niche and location, generate a list of 3 fictional but realistic similar businesses. 
              The output should be a valid JSON array of objects.

              Niche: ${reportData.targetNiche}
              Location: ${reportData.targetLocation}

              For each business, provide:
              - name: The name of the business.
              - description: A short, compelling description of what makes the business unique.
              - theme: A brief summary of their brand theme or aesthetic.
              - tag: A single, descriptive keyword (e.g., MODERN, VINTAGE, MINIMALIST).
              - color: A single color (e.g., 'blue', 'purple', 'green', 'pink', 'yellow', 'indigo') that represents the brand.

              Example format:
              [
                {
                  "name": "Example Biz",
                  "description": "This is an example description.",
                  "theme": "Example Theme",
                  "tag": "EXAMPLE",
                  "color": "blue"
                }
              ]
            `;

            const result = await model.generateContent(prompt);
            const response = await result.response;
            let text = response.text();
            
            text = text.replace(/^```json\n/, '').replace(/\n```$/, '');
            const jsonStartIndex = text.indexOf('[');
            const jsonEndIndex = text.lastIndexOf(']');

            if (jsonStartIndex !== -1 && jsonEndIndex !== -1) {
              text = text.substring(jsonStartIndex, jsonEndIndex + 1);
            } else {
              throw new Error('Could not find a valid JSON array in the response.');
            }
            
            let generatedBusinesses;
            try {
              generatedBusinesses = JSON.parse(text);
            } catch (jsonError) {
              throw new Error('Failed to parse AI response as JSON.');
            }

            await updateDoc(reportRef, { similarBusinesses: generatedBusinesses });
            setSimilarBusinesses(generatedBusinesses);
          }
        } else {
          setError('Report not found');
        }
      } catch (err) {
        let message = 'Failed to fetch report and generate businesses.';
        if (err instanceof Error) {
          message = err.message;
        }
        setError(message);
      } finally {
        setLoading(false);
      }
    };

    fetchReportAndGenerate();
  }, [reportId]);


  const handleLocateClick = (businessName: string) => {
    const query = encodeURIComponent(businessName);
    const url = `https://www.google.com/maps/search/?api=1&query=${query}`;
    window.open(url, '_blank');
  };

  // Safelist for Tailwind JIT compiler
  const colorClasses = {
    blue: 'border-blue-500 text-blue-500 hover:bg-blue-500 bg-blue-100 text-blue-800',
    purple: 'border-purple-500 text-purple-500 hover:bg-purple-500 bg-purple-100 text-purple-800',
    green: 'border-green-500 text-green-500 hover:bg-green-500 bg-green-100 text-green-800',
    pink: 'border-pink-500 text-pink-500 hover:bg-pink-500 bg-pink-100 text-pink-800',
    yellow: 'border-yellow-500 text-yellow-500 hover:bg-yellow-500 bg-yellow-100 text-yellow-800',
    indigo: 'border-indigo-500 text-indigo-500 hover:bg-indigo-500 bg-indigo-100 text-indigo-800',
  };


  if (loading) {
    return (
        <div className="flex flex-col items-center justify-center h-screen bg-gray-50 text-gray-700 font-sans">
            <BrainCircuit size={48} className="text-pink-500 animate-pulse" />
            <p className="mt-4 text-lg">AI is analyzing the market...</p>
            <p className="text-sm text-gray-500">Please wait a moment.</p>
        </div>
    );
  }

  if (error) {
    return <div className="flex items-center justify-center h-screen bg-red-50 text-red-500">Error: {error}</div>;
  }

  return (
    <div className="bg-gray-50 min-h-screen font-sans">
      <header className="bg-white shadow-sm p-4 flex justify-between items-center sticky top-0 z-20">
        <div className="flex items-center">
          <button onClick={() => navigate(`/report/${reportId}`)} className="bg-gray-100 hover:bg-gray-200 text-gray-600 font-bold p-2 rounded-full transition-colors">
            <ChevronLeft size={24} />
          </button>
          <h1 className="text-lg font-bold text-gray-800 ml-4">Similar Businesses</h1>
        </div>
      </header>

      <main className="p-4 md:p-8 max-w-5xl mx-auto">
         <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="text-left mb-8">
              <p className="text-sm text-gray-500">
                Analysis &gt; <span className="font-semibold text-pink-500">Similar Businesses</span>
              </p>
              <h2 className="text-4xl font-extrabold text-gray-800 mt-2 tracking-tight">Explore Similar Ventures</h2>
              <p className="text-gray-600 mt-2 max-w-2xl">
                AI has identified these existing businesses in the <span className="font-semibold">{report?.targetNiche}</span> niche. Learn from their branding and market positioning.
              </p>
            </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence>
                {similarBusinesses.map((biz, index) => (
                    <motion.div 
                        key={biz.name}
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -20, scale: 0.95 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className={`bg-white rounded-2xl shadow-lg overflow-hidden border-t-4 border-${biz.color}-500 flex flex-col`}
                    >
                        <div className="p-6 flex-grow">
                            <div className="flex justify-between items-start mb-4">
                                <h3 className="font-bold text-xl text-gray-800">{biz.name}</h3>
                                <span className={`text-xs font-bold bg-${biz.color}-100 text-${biz.color}-800 px-3 py-1 rounded-full uppercase tracking-wider`}>{biz.tag}</span>
                            </div>
                            <p className="text-sm text-gray-600 mb-4 h-20 overflow-auto">{biz.description}</p>
                            <div className="flex items-center text-sm text-gray-500">
                                <Sparkles size={16} className={`mr-2 text-${biz.color}-500`} />
                                <span>{biz.theme}</span>
                            </div>
                        </div>
                        <div className="bg-gray-50 p-4 border-t border-gray-100">
                            <Button 
                                onClick={() => handleLocateClick(biz.name)}
                                className={`w-full font-bold border-2 bg-transparent text-${biz.color}-500 border-${biz.color}-500 hover:bg-${biz.color}-500 hover:text-white transition-all duration-300`}
                            >
                                Locate Business <MapPin size={16} className="ml-2"/>
                            </Button>
                        </div>
                    </motion.div>
                ))}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
};

export default SimilarBusinessesPage;
