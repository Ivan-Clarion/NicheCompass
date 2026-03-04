import { ArrowRight, TrendingUp, Users, DollarSign } from "lucide-react";

const ReportCard = ({ type, title, location, demand, market, investment, color }) => {
  const colorClasses = {
    green: {
      bg: 'bg-green-100',
      border: 'border-green-300',
      text: 'text-green-800',
      tag: 'bg-green-200'
    },
    pink: {
      bg: 'bg-pink-100',
      border: 'border-pink-300',
      text: 'text-pink-800',
      tag: 'bg-pink-200'
    },
    yellow: {
      bg: 'bg-yellow-100',
      border: 'border-yellow-300',
      text: 'text-yellow-800',
      tag: 'bg-yellow-200'
    },
  };
  const selectedColor = colorClasses[color] || colorClasses.green;

  const getIcon = () => {
    if (demand) return <TrendingUp className="w-4 h-4" />;
    if (market) return <Users className="w-4 h-4" />;
    if (investment) return <DollarSign className="w-4 h-4" />;
    return null;
  }

  return (
    <div className={`p-6 rounded-2xl border-2 ${selectedColor.border} ${selectedColor.bg} flex flex-col gap-4 shadow-md`}>
      <div className={`text-xs font-bold uppercase px-3 py-1 rounded-full self-start ${selectedColor.tag} ${selectedColor.text}`}>{type}</div>
      <div>
        <h3 className="text-xl font-bold text-black">{title}</h3>
        <p className="text-gray-500 font-medium">{location}</p>
      </div>
      <div className={`flex items-center gap-2 font-bold ${selectedColor.text}`}>
        {getIcon()}
        <span>{demand || market || investment}</span>
      </div>
    </div>
  );
}

const RecentReports = () => {
  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-6">
        <h2 className="text-2xl font-bold mb-4 sm:mb-0">Recent Reports</h2>
        <a href="#" className="flex items-center gap-2 text-gray-600 font-bold hover:text-black self-start sm:self-center">
          View All <ArrowRight className="w-4 h-4" />
        </a>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <ReportCard 
          type="Service"
          title="Pet Grooming Salon"
          location="Portland, OR"
          demand="High Demand"
          color="green"
        />
        <ReportCard 
          type="Freelance"
          title="Freelance Developers"
          location="Remote / Global"
          market="Saturated Market"
          color="pink"
        />
        <ReportCard 
          type="Retail"
          title="Coffee Carts"
          location="Seattle, WA"
          investment="Med. Investment"
          color="yellow"
        />
      </div>
    </div>
  )
}

export default RecentReports;
