import { Search, MapPin, Wand2 } from "lucide-react";

const StartNewAnalysis = () => {
  return (
    <div className="bg-white/50 backdrop-blur-sm border border-gray-200/50 rounded-lg p-6 md:p-8 shadow-lg w-full mb-12">
      <h2 className="text-2xl font-bold mb-6">Start a New Analysis</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div>
          <label htmlFor="target-niche" className="block text-sm font-bold text-gray-700 mb-2">Target Niche</label>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input type="text" id="target-niche" placeholder="e.g., Pet Grooming" className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-yellow-400 focus:border-yellow-400" />
          </div>
        </div>
        <div>
          <label htmlFor="location" className="block text-sm font-bold text-gray-700 mb-2">Location</label>
          <div className="relative">
            <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input type="text" id="location" placeholder="e.g., Austin, TX" className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-yellow-400 focus:border-yellow-400" />
          </div>
        </div>
      </div>
      <div className="mb-8">
        <label className="block text-sm font-bold text-gray-700 mb-2">Output Type</label>
        <div className="flex flex-col sm:flex-row gap-4">
          <button className="px-6 py-3 sm:py-2 bg-gray-200 text-gray-800 font-bold rounded-full">Traditional Business</button>
          <button className="px-6 py-3 sm:py-2 bg-gray-100 text-gray-500 font-bold rounded-full">Tech Startup</button>
        </div>
      </div>
      <button className="w-full md:w-auto bg-yellow-400 hover:bg-yellow-500 text-black font-bold px-8 py-4 rounded-lg flex items-center justify-center gap-2 transition-colors">
        <Wand2 className="w-5 h-5" />
        Generate Insights
      </button>
    </div>
  );
};

export default StartNewAnalysis;
