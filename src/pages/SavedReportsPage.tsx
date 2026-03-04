import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Download, Sparkles, Database, Star, Rocket, Search, ArrowRight, Bot, Building, FileText, X, CheckCircle } from "lucide-react";

const SavedReportsPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showSuccessToast, setShowSuccessToast] = useState(false);
  const [selectedFormat, setSelectedFormat] = useState('pdf');
  const [isAnimatingOut, setIsAnimatingOut] = useState(false);
  const navigate = useNavigate();

  const openModal = () => {
    setIsAnimatingOut(false); // Reset animation state
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsAnimatingOut(true);
    setTimeout(() => {
      setIsModalOpen(false);
    }, 200); // Duration should match animation
  };


  useEffect(() => {
    if (showSuccessToast) {
      const timer = setTimeout(() => {
        setShowSuccessToast(false);
        closeModal();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [showSuccessToast]);

  const handleDownload = () => {
    setShowSuccessToast(true);
  };

  return (
    <div className="bg-gray-50 min-h-screen relative">
      {/* Success Toast */}
      {showSuccessToast && (
        <div className="absolute top-5 left-1/2 -translate-x-1/2 bg-green-200 text-green-800 p-3 rounded-lg flex items-center shadow-lg z-50 animate-in fade-in-0 slide-in-from-top-full">
          <CheckCircle size={20} className="mr-2" />
          <span>Blueprint Downloaded Successfully!</span>
           <button onClick={() => setShowSuccessToast(false)} className="ml-4 text-green-800 hover:text-green-900">
             <X size={16} />
           </button>
        </div>
      )}

      <header className="bg-white shadow-sm p-4 flex justify-between items-center">
        <div className="flex items-center">
          <button onClick={() => navigate(-1)} className="bg-gray-100 hover:bg-gray-200 text-gray-600 font-bold p-2 rounded-full transition-colors">
            <ChevronLeft size={24} />
          </button>
          <div className="ml-4">
            <h1 className="text-lg font-bold text-gray-800">Market Gap Report</h1>
            <p className="text-sm text-gray-500">Pet Grooming in Cebu City</p>
          </div>
        </div>
        <button onClick={openModal} className="bg-pink-500 text-white font-bold py-2 px-4 rounded-lg flex items-center hover:bg-pink-600 transition-colors">
          <Download size={16} className="mr-2" />
          Export Blueprint
        </button>
      </header>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-40">
          <div className={`bg-white rounded-2xl p-8 max-w-md w-full relative shadow-2xl ${isAnimatingOut ? 'animate-out fade-out-0 zoom-out-95' : 'animate-in fade-in-0 zoom-in-95'}`}>
            <button onClick={closeModal} className="absolute top-4 right-4 bg-gray-100 hover:bg-gray-200 text-gray-600 font-bold p-2 rounded-full transition-colors">
                <X size={24} />
            </button>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Export Your Blueprint</h2>
            
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-gray-500 mb-3">INCLUDE IN REPORT</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-700">Validated Pain Points</span>
                  <div className="w-5 h-5 bg-pink-500 rounded-full cursor-pointer"></div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-700">Market Gap Matrix</span>
                  <div className="w-5 h-5 bg-pink-500 rounded-full cursor-pointer"></div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-700">Tech Stack Recommendations</span>
                  <div className="w-5 h-5 bg-pink-500 rounded-full cursor-pointer"></div>
                </div>
                 <div className="flex justify-between items-center">
                  <span className="text-gray-700">AI Suggested Marketing Plan</span>
                  <div className="w-5 h-5 bg-pink-500 rounded-full cursor-pointer"></div>
                </div>
              </div>
            </div>

            <div className="mb-8">
                <h3 className="text-sm font-semibold text-gray-500 mb-3">Format</h3>
                <div className="flex bg-gray-100 rounded-full p-1">
                    <button onClick={() => setSelectedFormat('pdf')} className={`w-1/2 rounded-full py-2 font-semibold transition-colors ${selectedFormat === 'pdf' ? 'bg-white text-gray-800 shadow' : 'text-gray-500'}`}>Standard PDF</button>
                    <button onClick={() => setSelectedFormat('slides')} className={`w-1/2 rounded-full py-2 font-semibold transition-colors ${selectedFormat === 'slides' ? 'bg-white text-gray-800 shadow' : 'text-gray-500'}`}>Presentation Slides</button>
                </div>
            </div>

            <button onClick={handleDownload} className="w-full bg-yellow-400 text-gray-800 font-bold py-3 px-4 rounded-xl flex items-center justify-center hover:bg-yellow-500 transition-colors shadow-lg">
              <Download size={20} className="mr-2" />
              {selectedFormat === 'pdf' ? 'Download PDF' : 'Download Slides'}
            </button>
          </div>
        </div>
      )}

      <main className="p-8 pb-32">
        {/* ... rest of the page content ... */}
         {/* Proposed Business Idea */}
        <section className="bg-purple-100 rounded-2xl p-6 relative shadow-lg mb-8">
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
                <div className="text-purple-300">
                    <svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 24 24" fill="currentColor" className="opacity-50"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm3.5 13c-1.04 0-1.99.43-2.68 1.12-1.47-1.4-3.6-2.28-5.82-2.28-2.22 0-4.35.88-5.82 2.28C.43 16.99 0 17.94 0 19c0 .75.21 1.45.58 2.06.6.99 1.77 1.69 3.17 1.87C5.1 23.58 6.99 24 9 24c2.01 0 3.9-.42 5.25-1.07.4-.19.77-.42 1.1-.69.83-.69 1.5-1.58 1.9-2.58.39-1 .55-2.08.55-3.16 0-2.48-1.57-4.59-3.75-5.5zM12 4c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2z"/></svg>
                </div>
            </div>
             <div className="absolute -top-2 -right-2 text-purple-300">
                <Sparkles size={32} />
            </div>
            <div className="absolute -bottom-2 -left-2 text-purple-300">
                <Sparkles size={24} />
            </div>
        </section>


        {/* Validated Local Pain Points */}
        <section className="mb-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Validated Local Pain Points
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-green-100 border border-green-200 rounded-lg p-4">
              <div className="flex items-center mb-2">
                <img src="/default-avatar.svg" alt="Mark" className="w-10 h-10 rounded-full mr-3" />
                <div>
                  <p className="font-bold text-gray-800">Mark, 32</p>
                  <p className="text-sm text-gray-500">Dog Owner • 2 pets</p>
                </div>
              </div>
              <p className="text-gray-600 italic">"Traffic in Cebu is terrible. I wish someone would just come to my condo to groom my husky."</p>
            </div>
            <div className="bg-green-100 border border-green-200 rounded-lg p-4">
                <div className="flex items-center mb-2">
                    <img src="/default-avatar.svg" alt="Sarah" className="w-10 h-10 rounded-full mr-3" />
                    <div>
                        <p className="font-bold text-gray-800">Sarah, 28</p>
                        <p className="text-sm text-gray-500">Cat Owner • 1 pet</p>
                    </div>
                </div>
                <p className="text-gray-600 italic">"Most groomers don't know how to handle anxious cats. I need a specialist."</p>
            </div>
            <div className="bg-green-100 border border-green-200 rounded-lg p-4">
              <div className="flex items-center mb-2">
                <img src="/default-avatar.svg" alt="Javy" className="w-10 h-10 rounded-full mr-3" />
                <div>
                  <p className="font-bold text-gray-800">Javy, 35</p>
                  <p className="text-sm text-gray-500">Golden Retriever Owner</p>
                </div>
              </div>
              <p className="text-gray-600 italic">"Booking is a nightmare. I have to call 3 places just to find a slot. Why isn't there an app?"</p>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Local Market Gaps */}
            <section>
                <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                    <span className="text-yellow-500 mr-2">▲</span> Local Market Gaps
                </h3>
                <div className="space-y-4">
                    <div className="bg-yellow-100 border border-yellow-200 rounded-lg p-4">
                        <h4 className="font-bold text-gray-800 flex items-center mb-1"><Building className="w-4 h-4 mr-2"/> Traditional Vet Clinics</h4>
                        <p className="text-sm text-red-600 font-bold mb-2">WEAKNESS</p>
                        <p className="text-gray-600">Zero online booking capabilities. 85% require phone calls during business hours only.</p>
                    </div>
                    <div className="bg-yellow-100 border border-yellow-200 rounded-lg p-4">
                        <h4 className="font-bold text-gray-800 flex items-center mb-1"><Building className="w-4 h-4 mr-2"/> Mobile Vans</h4>
                        <p className="text-sm text-red-600 font-bold mb-2">WEAKNESS</p>
                        <p className="text-gray-600">Limited service radius. Most refuse to serve mountain barangays or high-rise condos.</p>
                    </div>
                </div>
                <div className="mt-6 flex space-x-4">
                    <button onClick={() => navigate('/similar-businesses')} className="bg-yellow-200 text-yellow-800 font-bold py-2 px-4 rounded-lg flex items-center hover:bg-yellow-300 transition-colors">
                        View Similar Businesses <ArrowRight size={16} className="ml-2" />
                    </button>
                    <button onClick={() => navigate('/competitor-comparison')} className="bg-pink-200 text-pink-800 font-bold py-2 px-4 rounded-lg flex items-center hover:bg-pink-300 transition-colors">
                        <FileText size={16} className="mr-2"/> Competitor Analysis
                    </button>
                </div>
            </section>

            {/* Recommended Action Plan */}
            <section>
                 <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                    <Sparkles size={24} className="mr-2 text-blue-500" />
                    Recommended Action Plan
                </h3>
                <div className="bg-blue-100 border border-blue-200 rounded-lg p-4 space-y-3">
                     <div className="bg-white rounded-lg p-3 flex items-center shadow">
                        <div className="bg-blue-200 p-2 rounded-full mr-4">
                            <Database size={20} className="text-blue-600" />
                        </div>
                        <div>
                            <h4 className="font-bold text-gray-800">Database Schema</h4>
                            <p className="text-sm text-gray-500">User, PetProfile, Booking, GroomerLocation</p>
                        </div>
                    </div>
                    <div className="bg-white rounded-lg p-3 flex items-center shadow">
                         <div className="bg-pink-200 p-2 rounded-full mr-4">
                            <Star size={20} className="text-pink-600" />
                        </div>
                        <div>
                            <h4 className="font-bold text-gray-800">Core Feature</h4>
                            <p className="text-sm text-gray-500">Real-time "Uber-style" groomer tracking</p>
                        </div>
                    </div>
                     <div className="bg-white rounded-lg p-3 flex items-center shadow">
                         <div className="bg-purple-200 p-2 rounded-full mr-4">
                            <Rocket size={20} className="text-purple-600" />
                        </div>
                        <div>
                            <h4 className="font-bold text-gray-800">Acquisition Strategy</h4>
                            <p className="text-sm text-gray-500">Partnerships with condo property managers</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
      </main>

       <footer className="sticky bottom-0 w-full py-4">
         <div className="bg-white/30 backdrop-blur-lg border border-white/40 rounded-full p-2 flex items-center max-w-2xl mx-auto shadow-lg">
            <div className="bg-pink-100 p-2 rounded-full mr-3">
                  <Bot size={20} className="text-pink-500"/>
            </div>
            <input type="text" placeholder="Ask the AI to expand on this idea..." className="w-full bg-transparent focus:outline-none text-gray-600 placeholder-gray-500" />
            <button className="bg-pink-500 text-white p-2 rounded-full hover:bg-pink-600 transition-colors">
                <ArrowRight size={20}/>
            </button>
          </div>
      </footer>
    </div>
  );
};

export default SavedReportsPage;
