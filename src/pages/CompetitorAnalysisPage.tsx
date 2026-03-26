import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { ChevronLeft, ArrowRight, BrainCircuit } from 'lucide-react';
import { useState, useEffect } from 'react';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { model } from '../lib/gemini';
import { motion } from 'framer-motion';

const CompetitorAnalysisPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { reportId } = useParams();
  const { competitor } = location.state || {};

  const [winningStrategy, setWinningStrategy] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [followUpPrompt, setFollowUpPrompt] = useState('');

  useEffect(() => {
    const generateWinningStrategy = async () => {
      if (!reportId || !competitor) {
        setError('Report ID or competitor data not found.');
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const reportRef = doc(db, 'reports', reportId);
        const reportSnap = await getDoc(reportRef);

        if (!reportSnap.exists()) {
          throw new Error('Report not found');
        }
        const reportData = reportSnap.data();
        const businessName = reportData.businessIdea?.name || 'Your Startup';
        const niche = reportData.targetNiche;

        // Check if winning strategy for this competitor already exists
        if (reportData.winningStrategies && reportData.winningStrategies[competitor.name]) {
          setWinningStrategy(reportData.winningStrategies[competitor.name]);
        } else {
          const prompt = `
            You are a business strategist.
            Generate a "Winning Strategy" table to outperform a specific competitor.

            The new business is called "${businessName}" in the "${niche}" niche.
            The competitor is "${competitor.name}".

            The output must be a single valid JSON object with a single key: "winningStrategy".
            - "winningStrategy": An array of objects, where each object represents a strategic aspect.
              - Each object should have the keys: "strategy", "${businessName}", and "${competitor.name}".
              - The "strategy" should be a string (e.g., 'Target Audience', 'Unique Selling Proposition').
              - The values for the business and the competitor should be short, descriptive strings that compare their approaches.
              - Include at least 5-7 relevant strategic aspects.

            Here is the structure I expect:
            {
              "winningStrategy": [
                { "strategy": "Example Strategy", "${businessName}": "Your Approach", "${competitor.name}": "Their Approach" },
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
          const newWinningStrategy = aiResult.winningStrategy || [];

          // Save the new winning strategy to the report in Firestore
          await updateDoc(reportRef, {
            [`winningStrategies.${competitor.name}`]: newWinningStrategy
          });

          setWinningStrategy(newWinningStrategy);
        }

      } catch (err) {
        console.error("Error during AI generation:", err);
        setError(err instanceof Error ? err.message : 'An unexpected error occurred.');
      } finally {
        setLoading(false);
      }
    };

    generateWinningStrategy();
  }, [reportId, competitor]);

  const businessName = "Your Startup";
  const competitorName = competitor?.name || 'Competitor';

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
        {loading && (
          <div className="flex flex-col items-center justify-center h-64">
              <BrainCircuit size={48} className="text-pink-500 animate-pulse" />
              <p className="mt-4 text-lg text-gray-700">AI is generating your winning strategy...</p>
              <p className="text-sm text-gray-500">This might take a moment.</p>
          </div>
        )}
        {error && <div className="flex items-center justify-center h-64 bg-red-50 text-red-500">Error: {error}</div>}
        {!loading && !error && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.6 }} className="bg-white rounded-2xl shadow-lg p-6 max-w-5xl mx-auto overflow-x-auto">
               <div className="grid grid-cols-3 gap-4 text-center min-w-[700px]">
                    <div className="text-left font-semibold text-gray-500 text-sm uppercase p-4">Strategy</div>
                    <div className="bg-pink-50 rounded-xl p-4">
                        <p className="text-xs font-bold text-pink-500">YOUR STARTUP</p>
                        <p className="font-bold text-gray-800">{businessName.toUpperCase()}</p>
                    </div>
                    <div className="p-4"><p className="font-bold text-gray-800">{competitorName.toUpperCase()}</p></div>

                    {winningStrategy.map((row, index) => (
                        <motion.div key={index} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: index * 0.1 }} className="contents">
                            <div className="text-left font-semibold text-gray-700 p-4 flex items-center border-t border-gray-100">{row.strategy}</div>
                            <div className="bg-pink-50 rounded-xl p-4 flex items-center justify-center text-gray-800 font-semibold border-t border-transparent">{row[businessName]}</div>
                            <div className="p-4 flex items-center justify-center text-gray-600 border-t border-gray-100">{row[competitorName]}</div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        )}

        <div className="pt-4">
          <button
            onClick={() => navigate(`/report/${reportId}/comparison`)}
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
