import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Search, Sparkles, ArrowRight, MapPin } from 'lucide-react';

const SimilarBusinessesPage = () => {
  const navigate = useNavigate();

  const businesses = [
    {
      name: 'Paw-some Spa',
      description: 'High-end grooming and daycare for discerning pets.',
      theme: 'Mint Green Theme',
      tag: 'LUXURY',
      image: '/img/paw-some-spa.png',
      color: 'green',
      path: '/competitor-analysis'
    },
    {
      name: 'Bark & Bathe',
      description: 'Affordable mobile grooming vans that come to your door.',
      theme: 'Bubblegum Pink Theme',
      tag: 'MOBILE',
      image: '/img/bark-and-bathe.png',
      color: 'pink',
      path: '/competitor-analysis'
    },
    {
      name: 'CondoPets',
      description: 'In-home grooming services specialized for condo residents.',
      theme: 'Highlighter Yellow Theme',
      tag: 'NICHE',
      image: '/img/condopets.png',
      color: 'yellow',
      path: '/competitor-analysis'
    }
  ];

  return (
    <div className="bg-gray-50 min-h-screen font-sans">
      <header className="bg-white shadow-sm p-4 flex items-center sticky top-0 z-10">
        <button onClick={() => navigate('/saved-reports')} className="bg-gray-100 hover:bg-gray-200 text-gray-600 font-bold p-2 rounded-full transition-colors">
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-lg font-bold text-gray-800 mx-auto">Similar Businesses</h1>
      </header>

      <main className="p-8">
        <div className="text-center mb-8">
          <button className="bg-pink-100 text-pink-500 font-semibold py-2 px-4 rounded-full inline-flex items-center">
            <Search size={16} className="mr-2" />
            Niche: Pet Grooming
          </button>
        </div>

        <div className="space-y-6">
          {businesses.map((biz) => (
            <div key={biz.name} className={`bg-${biz.color}-100 p-4 rounded-2xl shadow-md flex items-center`}>
              <img src={biz.image} alt={biz.name} className="w-24 h-24 rounded-lg mr-4"/>
              <div className="flex-grow">
                <div className="flex justify-between items-start">
                    <div>
                        <h2 className="font-bold text-lg text-gray-800">{biz.name}</h2>
                        <p className="text-sm text-gray-600">{biz.description}</p>
                    </div>
                    <span className={`text-xs font-bold bg-${biz.color}-200 text-${biz.color}-800 px-2 py-1 rounded-full`}>{biz.tag}</span>
                </div>
                <div className="flex justify-between items-end mt-2">
                    <div className="flex items-center text-sm text-gray-500">
                        <Sparkles size={16} className={`mr-2 text-${biz.color}-500`} />
                        <span>{biz.theme}</span>
                    </div>
                    <button 
                        onClick={() => navigate(biz.path)}
                        className={`bg-${biz.color}-500 text-white font-bold py-2 px-6 rounded-lg hover:bg-${biz.color}-600 transition-colors flex items-center`}
                    >
                        <MapPin size={16} className="mr-2" />
                        Locate on Maps
                    </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
        
      <footer className="sticky bottom-0 w-full py-4 bg-gray-50">
         <div className="bg-white border-2 border-gray-200 rounded-full p-2 flex items-center max-w-3xl mx-auto shadow-lg">
            <input type="text" placeholder="Ask about these competitors..." className="w-full bg-transparent focus:outline-none text-gray-600 placeholder-gray-500 px-4" />
            <button className="bg-pink-500 text-white p-3 rounded-full hover:bg-pink-600 transition-colors">
                <ArrowRight size={20}/>
            </button>
          </div>
      </footer>
    </div>
  );
};

export default SimilarBusinessesPage;
