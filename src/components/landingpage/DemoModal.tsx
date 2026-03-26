import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, Loader } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface DemoModalProps {
  show: boolean;
  onClose: () => void;
  searchQuery: string;
  analysisData: any | null;
  isLoading: boolean;
}

const LoadingSpinner: React.FC = () => (
  <div className="flex flex-col items-center justify-center h-full">
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
    >
      <Loader className="w-16 h-16 text-black" />
    </motion.div>
    <p className="text-xl font-bold mt-4">Analyzing... This may take a moment.</p>
  </div>
);

const ErrorMessage: React.FC = () => (
    <div className="flex flex-col items-center justify-center h-full">
        <p className="text-xl font-bold mt-4">Sorry, we couldn't generate an analysis. Please try again.</p>
    </div>
);

const DemoModal: React.FC<DemoModalProps> = ({ show, onClose, searchQuery, analysisData, isLoading }) => {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate('/signup');
  };

  const output = analysisData;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 50 }}
            className="bg-[#FDFCF7] border-4 border-black shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] w-full max-w-3xl h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center p-6 border-b-4 border-black">
              <div className="flex items-center gap-4">
                <h2 className="text-3xl font-black tracking-tighter uppercase">AI Analysis</h2>
                <span className="text-sm font-bold text-white bg-green-500 border-2 border-black px-2 py-1">DEMO</span>
              </div>
              <div className="flex items-center gap-4">
                <button 
                  onClick={handleGetStarted}
                  className="bg-[#FFD54F] text-black font-black text-sm py-2 px-4 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all flex items-center gap-2"
                >
                  Get Started <ArrowRight className="w-4 h-4" />
                </button>
                <button onClick={onClose} className="p-2 border-2 border-black bg-white hover:bg-gray-100">
                  <X className="w-6 h-6 text-black" />
                </button>
              </div>
            </div>
            
            <div className="p-8 overflow-y-auto flex-grow">
                {isLoading ? (
                    <LoadingSpinner />
                ) : !output ? (
                    <ErrorMessage />
                ) : (
                    <div className="space-y-8">
                        <div className="text-center p-6 bg-yellow-100 border-2 border-black">
                        <p className="text-lg font-bold text-gray-700">Analysis for Niche:</p>
                        <h3 className="text-4xl font-black text-black tracking-tighter my-2">"{output.niche}"</h3>
                        <p className="text-base font-medium max-w-xl mx-auto">{output.analysis}</p>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="p-6 border-2 border-black bg-white">
                            <h4 className="text-xl font-black tracking-wider uppercase text-pink-500 mb-3">Target Audience</h4>
                            <p className="font-bold mb-1"><span className="underline">Primary:</span> {output.audience.primary}</p>
                            <p className="font-bold mb-3"><span className="underline">Secondary:</span> {output.audience.secondary}</p>
                            <p className="text-sm font-semibold text-gray-600">{output.audience.demographics}</p>
                        </div>

                        <div className="p-6 border-2 border-black bg-white">
                            <h4 className="text-xl font-black tracking-wider uppercase text-blue-500 mb-3">Potential Score</h4>
                            <div className="text-7xl font-black text-center text-blue-500">{output.potentialScore}<span className="text-4xl">%</span></div>
                            <p className="text-center text-sm font-bold text-gray-600 mt-2">based on current market trends</p>
                        </div>
                        </div>

                        <div>
                        <h4 className="text-xl font-black tracking-wider uppercase text-red-500 mb-4">User Pain Points</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {output.painPoints.map((point: any, index: number) => (
                            <div key={index} className="p-4 border-2 border-black bg-red-50">
                                <h5 className="font-black text-lg">{point.title}</h5>
                                <p className="font-medium text-gray-700">{point.description}</p>
                            </div>
                            ))}
                        </div>
                        </div>

                        <div>
                        <h4 className="text-xl font-black tracking-wider uppercase text-green-500 mb-4">Proposed Solution</h4>
                        <div className="p-6 border-2 border-black bg-green-50">
                            <p className="font-bold text-lg mb-3">{output.solution.concept}</p>
                            <h5 className="font-black mb-2">Key Features:</h5>
                            <ul className="list-disc list-inside space-y-1 font-medium">
                            {output.solution.keyFeatures.map((feature: any, index: number) => (
                                <li key={index}>{feature}</li>
                            ))}
                            </ul>
                        </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="p-6 border-2 border-black bg-white">
                            <h4 className="text-xl font-black tracking-wider uppercase text-purple-500 mb-3">Marketing Angles</h4>
                            <ul className="list-disc list-inside space-y-2 font-bold text-purple-900">
                            {output.marketingAngles.map((angle: any, index: number) => (
                                <li key={index}>"{angle}"</li>
                            ))}
                            </ul>
                        </div>
                        
                        <div className="p-6 border-2 border-black bg-white">
                            <h4 className="text-xl font-black tracking-wider uppercase text-indigo-500 mb-3">Monetization Strategy</h4>
                            <ul className="list-disc list-inside space-y-1 font-medium">
                            {output.monetization.map((strategy: any, index: number) => (
                                <li key={index}>{strategy}</li>
                            ))}
                            </ul>
                        </div>
                        </div>
                    </div>
                )}
            </div>

          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default DemoModal;
