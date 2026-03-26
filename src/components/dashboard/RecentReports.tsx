import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { collection, query, limit, onSnapshot, doc, deleteDoc, where } from 'firebase/firestore';
import { db } from '../../firebase';
import { useAuth } from '../../lib/useAuth';
import { ArrowRight, FileText, Trash2 } from "lucide-react";
import ConfirmationModal from './ConfirmationModal';

const ReportCard = ({ report, color, onDelete }) => {
  const navigate = useNavigate();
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

  const handleDelete = (e) => {
    e.stopPropagation(); // Prevent card click event
    onDelete(report.id);
  };

  return (
    <div 
      className={`p-6 rounded-2xl border-2 ${selectedColor.border} ${selectedColor.bg} flex flex-col gap-4 shadow-md hover:shadow-lg transition-shadow relative group`}
    >
        <div className="absolute top-4 right-4">
            <button 
                onClick={handleDelete}
                className="p-2 rounded-full bg-white/50 opacity-0 group-hover:opacity-100 transition-opacity text-gray-500 hover:text-red-500 hover:bg-white"
            >
                <Trash2 size={20} />
            </button>
        </div>
      <div onClick={() => navigate(`/report/${report.id}`)} className="cursor-pointer">
        <div className={`text-xs font-bold uppercase px-3 py-1 rounded-full self-start ${selectedColor.tag} ${selectedColor.text}`}>{report.outputType}</div>
        <div className="mt-4">
            <h3 className="text-xl font-bold text-black">{report.businessIdea?.name || 'Untitled Report'}</h3>
            <p className="text-gray-500 font-medium">{report.targetLocation}</p>
        </div>
        <div className={`flex items-center gap-2 font-bold ${selectedColor.text} mt-4`}>
            <FileText className="w-4 h-4" />
            <span>{new Date(report.createdAt?.seconds * 1000).toLocaleDateString()}</span>
        </div>
      </div>
    </div>
  );
}

const RecentReports = () => {
  const { user } = useAuth();
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [reportToDelete, setReportToDelete] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) return;

    const reportsCollection = collection(db, 'reports');
    const q = query(reportsCollection, where("userId", "==", user.uid));

    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const reportsData = [];
      querySnapshot.forEach((doc) => {
        reportsData.push({ id: doc.id, ...doc.data() });
      });
      reportsData.sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0));
      setReports(reportsData.slice(0,3));
      setLoading(false);
    }, (error) => {
      console.error("Error fetching recent reports: ", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user]);

  const openConfirmationModal = (reportId: string) => {
    setReportToDelete(reportId);
    setIsModalOpen(true);
  };

  const closeConfirmationModal = () => {
    setReportToDelete(null);
    setIsModalOpen(false);
  };

  const handleConfirmDelete = async () => {
    if (reportToDelete) {
      try {
        await deleteDoc(doc(db, 'reports', reportToDelete));
        // The onSnapshot listener will automatically update the UI
      } catch (error) {
        console.error("Error deleting report: ", error);
      }
      closeConfirmationModal();
    }
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-6">
        <h2 className="text-2xl font-bold mb-4 sm:mb-0">Recent Reports</h2>
        <a href="/saved-reports" className="flex items-center gap-2 text-gray-600 font-bold hover:text-black self-start sm:self-center">
          View All <ArrowRight className="w-4 h-4" />
        </a>
      </div>
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="p-6 rounded-2xl border-2 border-gray-200 bg-gray-100 animate-pulse h-48"></div>
          ))}
        </div>
      ) : reports.length === 0 ? (
        <div className="text-center py-12 px-6 bg-gray-100 rounded-2xl">
            <FileText className="w-12 h-12 mx-auto text-gray-400 mb-4"/>
            <h3 className="text-xl font-bold mb-2">No Reports Yet</h3>
            <p className="text-gray-600">Your generated reports will appear here.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reports.map((report, index) => (
            <ReportCard 
              key={report.id}
              report={report}
              color={['green', 'pink', 'yellow'][index % 3]}
              onDelete={openConfirmationModal}
            />
          ))}
        </div>
      )}
      <ConfirmationModal 
        isOpen={isModalOpen}
        onClose={closeConfirmationModal}
        onConfirm={handleConfirmDelete}
        title="Are you sure?"
        message="This action will permanently delete the report. This cannot be undone."
      />
    </div>
  )
}

export default RecentReports;
