import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { model } from '../lib/gemini';
import { ChevronLeft, Zap, BrainCircuit } from "lucide-react";
import { motion, AnimatePresence } from 'framer-motion';

const CompetitorComparisonPage = () => {
  const { reportId } = useParams();
  const navigate = useNavigate();
  const [report, setReport] = useState<any>(null);
  const [winningStrategy, setWinningStrategy] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchReportAndGenerateComparison = async () => {
      try {
        if (!reportId) throw new Error('Report ID not found');

        const reportRef = doc(db, 'reports', reportId);
        const reportSnap = await getDoc(reportRef);

        if (!reportSnap.exists()) throw new Error('Report not found');

        const reportData = reportSnap.data();
        setReport(reportData);

        if (reportData.winningStrategy) {
          setWinningStrategy(reportData.winningStrategy);
        } else {
          const businessName = reportData.businessIdea?.name || 'Your Startup';
          const competitor1 = reportData.competitorAnalysis?.[0]?.name || 'Competitor A';
          const competitor2 = reportData.competitorAnalysis?.[1]?.name || 'Competitor B';
          const niche = reportData.targetNiche;

          const prompt = `
            Analyze the competitive landscape for a new business in the "${niche}" niche.
            The new business is called "${businessName}".
            The main competitors are "${competitor1}" and "${competitor2}".

            Generate a winning strategy.
            The output must be a single valid JSON object with a single key: "winningStrategy".

            - "winningStrategy": An array of objects, where each object represents a strategic element.
              - Each object should have the keys: "strategy" and "details".
              - The "strategy" should be a string (e.g., 'Value Proposition', 'Marketing').
              - The "details" should be a concise, actionable strategy for the new business to outperform its competitors, based on the comparison data.

            Here is the structure I expect:
            {
              "winningStrategy": [
                { "strategy": "Example Strategy", "details": "Your detailed strategy here..." },
                ...
              ]
            }
          `;

          const result = await model.generateContent(prompt);
          const response = await result.response;
          let text = response.text();

          text = text.replace(/^```json\n/, '').replace(/\n```$/, '');
          const jsonStartIndex = text.indexOf('{');
          const jsonEndIndex = text.lastIndexOf('}');

          if (jsonStartIndex === -1 || jsonEndIndex === -1) {
            throw new Error('Could not find a valid JSON object in the AI response.');
          }
          text = text.substring(jsonStartIndex, jsonEndIndex + 1);

          const aiResult = JSON.parse(text);

          await updateDoc(reportRef, {
            winningStrategy: aiResult.winningStrategy || []
          });

          setWinningStrategy(aiResult.winningStrategy || []);
        }

      } catch (err) {
        console.error("Error during AI generation:", err);
        setError(err instanceof Error ? err.message : 'An unexpected error occurred.');
      } finally {
        setLoading(false);
      }
    };

    fetchReportAndGenerateComparison();
  }, [reportId]);

  const businessName = report?.businessIdea?.name?.toUpperCase() || 'YOUR STARTUP';

  if (loading) {
    return (
        <div className="flex flex-col items-center justify-center h-screen bg-gray-50 text-gray-700 font-sans">
            <BrainCircuit size={48} className="text-pink-500 animate-pulse" />
            <p className="mt-4 text-lg">AI is generating competitive analysis...</p>
            <p className="text-sm text-gray-500">This might take a moment.</p>
        </div>
    );
  }

  if (error) {
    return <div className="flex items-center justify-center h-screen bg-red-50 text-red-500">Error: {error}</div>;
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="bg-gray-50 min-h-screen font-sans">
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

      <main className="p-4 md:p-8">
         <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="mb-8 max-w-5xl mx-auto">
            <p className="text-sm text-gray-500">
                Analysis &gt; <span className="font-semibold text-pink-500">Competitor Comparison</span>
            </p>
            <h2 className="text-4xl font-bold text-gray-800 mt-2">{businessName} vs. Market</h2>
            <p className="text-gray-600 mt-2 max-w-2xl">
                AI-powered feature mapping against top-tier competitors in the {report?.targetNiche} niche.
            </p>
            </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.6 }} className="mt-8 bg-white rounded-2xl shadow-lg p-6 max-w-5xl mx-auto overflow-x-auto">
            <h3 className="font-bold text-lg text-gray-800 mb-4 flex items-center"><Zap size={20} className="mr-2 text-pink-500"/> AI-Generated Winning Strategy</h3>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Strategy
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Details
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  <AnimatePresence>
                    {winningStrategy.map((row, index) => (
                      <motion.tr key={index} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: index * 0.1 }}>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{row.strategy}</td>
                        <td className="px-6 py-4 whitespace-pre-wrap text-sm text-gray-500">{row.details}</td>
                      </motion.tr>
                    ))}
                  </AnimatePresence>
                </tbody>
              </table>
            </div>
        </motion.div>
      </main>
    </motion.div>
  );
};

export default CompetitorComparisonPage;
