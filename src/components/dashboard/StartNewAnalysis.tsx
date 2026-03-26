import { Search, MapPin, Wand2 } from "lucide-react";
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ConfirmationModal from "./ConfirmationModal";

const StartNewAnalysis = () => {
  const [outputType, setOutputType] = useState('Traditional Business');
  const [targetNiche, setTargetNiche] = useState('');
  const [location, setLocation] = useState('');
  const [businessDescription, setBusinessDescription] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();

  const handleGenerateInsights = () => {
    if (!targetNiche || !location) {
      setIsModalOpen(true);
      return;
    }
    navigate('/generating-report', {
      state: {
        targetNiche,
        location,
        outputType,
        businessDescription
      }
    });
  };

  return (
    <div className="bg-white/50 backdrop-blur-sm border border-gray-200/50 rounded-lg p-6 md:p-8 shadow-lg w-full mb-12">
      <h2 className="text-2xl font-bold mb-6">Start a New Analysis</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div>
          <label htmlFor="target-niche" className="block text-sm font-bold text-gray-700 mb-2">Target Niche</label>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input type="text" id="target-niche" placeholder="e.g., Pet Grooming" className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-yellow-400 focus:border-yellow-400" value={targetNiche} onChange={(e) => setTargetNiche(e.target.value)} />
          </div>
        </div>
        <div>
          <label htmlFor="location" className="block text-sm font-bold text-gray-700 mb-2">Location</label>
          <div className="relative">
            <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input type="text" id="location" placeholder="e.g., Austin, TX" className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-yellow-400 focus:border-yellow-400" value={location} onChange={(e) => setLocation(e.target.value)} />
          </div>
        </div>
      </div>
      <div className="mb-6">
        <label htmlFor="business-description" className="block text-sm font-bold text-gray-700 mb-2">
          Business Description <span className="text-gray-500 font-normal">(Optional)</span>
        </label>
        <textarea
          id="business-description"
          placeholder="e.g., A mobile dog grooming service that uses eco-friendly products."
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-yellow-400 focus:border-yellow-400"
          rows={3}
          value={businessDescription}
          onChange={(e) => setBusinessDescription(e.target.value)}
        ></textarea>
      </div>
      <div className="mb-8">
        <label className="block text-sm font-bold text-gray-700 mb-2">Output Type</label>
        <div className="flex flex-col sm:flex-row gap-4">
        <button
            onClick={() => setOutputType('Traditional Business')}
            className={`px-6 py-3 sm:py-2 font-bold rounded-full transition-colors ${
              outputType === 'Traditional Business'
                ? 'bg-gray-800 text-white'
                : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
            }`}
          >
            Traditional Business
          </button>
          <button
            onClick={() => setOutputType('Tech Startup')}
            className={`px-6 py-3 sm:py-2 font-bold rounded-full transition-colors ${
              outputType === 'Tech Startup'
                ? 'bg-gray-800 text-white'
                : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
            }`}
          >
            Tech Startup
          </button>
          <button
            onClick={() => setOutputType('Both')}
            className={`px-6 py-3 sm:py-2 font-bold rounded-full transition-colors ${
              outputType === 'Both'
                ? 'bg-gray-800 text-white'
                : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
            }`}
          >
            Both
          </button>
        </div>
      </div>
      <button onClick={handleGenerateInsights} className="w-full md:w-auto bg-yellow-400 hover:bg-yellow-500 text-black font-bold px-8 py-4 rounded-lg flex items-center justify-center gap-2 transition-colors">
        <Wand2 className="w-5 h-5" />
        Generate Insights
      </button>
      <ConfirmationModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};

export default StartNewAnalysis;