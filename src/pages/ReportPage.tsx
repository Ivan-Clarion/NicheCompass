import { ChevronLeft, Download, Sparkles, Lightbulb } from 'lucide-react';

const ReportPage = () => {
  return (
    <div className="bg-white min-h-screen">
      <header className="flex items-center justify-between p-4 border-b">
        <div className="flex items-center">
          <ChevronLeft className="h-6 w-6 text-gray-500" />
          <div className="ml-4">
            <h1 className="text-lg font-bold">Market Gap Report</h1>
            <p className="text-sm text-gray-500">Pet Grooming in Cebu City</p>
          </div>
        </div>
        <button className="bg-pink-500 text-white flex items-center px-4 py-2 rounded-lg shadow-md">
          <Download size={16} className="mr-2" />
          Export PDF Blueprint
        </button>
      </header>

      <main className="p-8">
        <section className="bg-purple-100 rounded-2xl p-6 relative shadow-lg">
          <div className="flex justify-between items-start">
            <div>
              <div className="flex items-center mb-4">
                <span className="bg-purple-200 text-purple-800 text-xs font-bold px-3 py-1 rounded-full">PROPOSED BUSINESS IDEA</span>
                <span className="ml-4 flex items-center text-sm text-purple-800 font-semibold">
                  <Sparkles size={16} className="mr-2 text-purple-500" />
                  AI Confidence: 94%
                </span>
              </div>
              <h2 className="text-4xl font-bold text-gray-800 mb-2">GroomGo</h2>
              <p className="text-gray-600 max-w-lg">
                An on-demand, mobile-first platform connecting certified local groomers with pet owners for in-home services, specifically targeting high-rise condo residents and anxious pets.
              </p>
            </div>
            <div className="bg-white p-4 rounded-full shadow-md">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-purple-500" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M10 3.5c-1.38 0-2.5 1.12-2.5 2.5s1.12 2.5 2.5 2.5 2.5-1.12 2.5-2.5-1.12-2.5-2.5-2.5zM4.23 13.04c-.38.38-.38 1.02 0 1.41.38.38 1.02.38 1.41 0L10 9.12l4.35 4.35c.38.38 1.02.38 1.41 0 .38-.38.38-1.02 0-1.41L11.41 7.7c-.38-.38-1.02-.38-1.41 0L4.23 13.04zM3.5 10c-1.38 0-2.5 1.12-2.5 2.5S2.12 15 3.5 15s2.5-1.12 2.5-2.5S4.88 10 3.5 10zm13 0c-1.38 0-2.5 1.12-2.5 2.5s1.12 2.5 2.5 2.5 2.5-1.12 2.5-2.5-1.12-2.5-2.5-2.5z"/>
                </svg>
            </div>
          </div>
        </section>

        <section className="mt-8">
          <h3 className="text-xl font-bold flex items-center text-gray-800 mb-4">
             <Lightbulb size={20} className="mr-2 text-green-500" />
             Validated Local Pain Points
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-green-50 border border-green-200 rounded-2xl p-6">
              <div className="flex items-start">
                  <img src="https://i.imgur.com/sR4Jc6r.png" alt="Mark, 32" className="w-12 h-12 rounded-full mr-4" />
                  <div>
                      <p className="font-bold text-gray-800">Mark, 32</p>
                      <p className="text-sm text-gray-600">Dog Owner • 2 pets</p>
                  </div>
              </div>
              <p className="text-gray-700 mt-4 text-lg">"Traffic in Cebu is terrible. I wish someone would just come to my condo to groom my husky."</p>
            </div>
            
            <div className="bg-green-50 border border-green-200 rounded-2xl p-6">
                <div className="flex items-start">
                    <img src="https://i.imgur.com/9yG7z2Y.png" alt="Sarah, 28" className="w-12 h-12 rounded-full mr-4" />
                    <div>
                        <p className="font-bold text-gray-800">Sarah, 28</p>
                        <p className="text-sm text-gray-600">Cat Owner • 1 pet</p>
                    </div>
                </div>
                <p className="text-gray-700 mt-4 text-lg">"Most groomers don't know how to handle anxious cats. I need a specialist."</p>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-2xl p-6">
                <div className="flex items-start">
                    <img src="https://i.imgur.com/nV23r2j.png" alt="Javy, 35" className="w-12 h-12 rounded-full mr-4" />
                    <div>
                        <p className="font-bold text-gray-800">Javy, 35</p>
                        <p className="text-sm text-gray-600">Golden Retriever Owner</p>
                    </div>
                </div>
                <p className="text-gray-700 mt-4 text-lg">"Booking is a nightmare. I have to call 3 places just to find a slot. Why isn't there an app?"</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default ReportPage;
