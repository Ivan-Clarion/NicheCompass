import { ArrowLeft, Search, X } from 'lucide-react';

const GeneratingReportPage = () => {
  return (
    <div className="bg-gray-50 min-h-screen">
      <header className="bg-white border-b border-gray-200 p-4 flex items-center justify-between">
        <button className="p-2 rounded-full hover:bg-gray-100">
          <ArrowLeft size={20} />
        </button>
        <h1 className="font-bold text-lg">Generating Report</h1>
        <div className="w-8"></div>
      </header>
      <main className="p-4 md:p-8 flex flex-col items-center">
        <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-md text-center mb-8">
          <div className="w-16 h-16 bg-pink-100 rounded-full mx-auto flex items-center justify-center mb-4">
            <Search className="text-pink-500" size={32} />
          </div>
          <h2 className="text-2xl font-bold mb-2">Analyzing the local market...</h2>
          <div className="w-full bg-gray-200 rounded-full h-2.5 mb-4">
            <div className="bg-pink-500 h-2.5 rounded-full w-[66%]"></div>
          </div>
          <p className="text-gray-600 mb-4">Step 2 of 3: Simulating virtual focus group in <span className="font-bold text-pink-500">Cebu City...</span></p>
          <div className="bg-gray-100 rounded-lg p-3 flex items-center justify-center">
            <Search size={16} className="text-gray-500 mr-2" />
            <span className="text-sm font-medium">Finding niche opportunities</span>
          </div>
        </div>
        
        <div className="w-full max-w-md mb-8">
          <img src="https://i.imgur.com/map_image.png" alt="Map of Cebu City" className="rounded-2xl shadow-lg" />
        </div>

        <div className="w-full max-w-md mb-8">
            <div className="relative">
                <input type="text" placeholder="Ask NicheCompass AI..." className="w-full pl-4 pr-12 py-3 border border-gray-300 rounded-full focus:ring-pink-500 focus:border-pink-500" />
                <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-pink-500 text-white rounded-full p-2 hover:bg-pink-600 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M10 18a8 8 0 100-16 8 8 0 000 16zM5 9a1 1 0 000 2h4a1 1 0 100-2H5zm10.707 1.293a1 1 0 00-1.414-1.414L12 11.586l-2.293-2.293a1 1 0 00-1.414 1.414L10.586 13l-2.293 2.293a1 1 0 101.414 1.414L12 14.414l2.293 2.293a1 1 0 001.414-1.414L13.414 13l2.293-2.293z" />
                    </svg>
                </button>
            </div>
        </div>

        <button className="bg-white border border-gray-300 text-gray-700 font-semibold py-3 px-8 rounded-full hover:bg-gray-100 transition-colors flex items-center gap-2">
          <X size={16} />
          Cancel Generation
        </button>
      </main>
    </div>
  );
};

export default GeneratingReportPage;