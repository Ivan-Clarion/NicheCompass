import { useEffect, useState } from 'react';
import { collection, getDocs, query, doc, deleteDoc, where } from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth } from '../lib/useAuth';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/dashboard/Navbar'; 
import ConfirmationModal from '../components/dashboard/ConfirmationModal';
import { ChevronLeft, FileText, Trash2 } from 'lucide-react';

const SavedReportCard = ({ report, onDelete }) => {
  const navigate = useNavigate();

  const handleDelete = (e) => {
    e.preventDefault(); // Prevent navigation
    e.stopPropagation();
    onDelete(report.id);
  };

  return (
    <div className="block p-6 bg-white rounded-lg border border-gray-200 shadow-md hover:bg-gray-100 transition-all hover:shadow-lg relative group">
      <div className="absolute top-4 right-4">
        <button 
            onClick={handleDelete}
            className="p-2 rounded-full bg-gray-100/80 opacity-0 group-hover:opacity-100 transition-opacity text-gray-500 hover:text-red-500 hover:bg-white"
        >
            <Trash2 size={20} />
        </button>
      </div>
      <Link to={`/report/${report.id}`} >
        <h5 className="mb-2 text-xl font-bold tracking-tight text-gray-900">{report.businessIdea?.name || 'Untitled Report'}</h5>
        <p className="font-normal text-gray-600 line-clamp-3">{report.businessIdea?.description || 'No description available.'}</p>
        <div className="mt-4 pt-4 border-t border-gray-200">
            <p className="text-sm text-gray-500">
                <span className="font-semibold">Niche:</span> {report.targetNiche}
            </p>
            <p className="text-sm text-gray-500">
                <span className="font-semibold">Location:</span> {report.targetLocation}
            </p>
        </div>
      </Link>
    </div>
  );
};

const SavedReportsPage = () => {
  const { user } = useAuth();
  const [reports, setReports] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [reportToDelete, setReportToDelete] = useState<string | null>(null);
  const navigate = useNavigate();

  const fetchReports = async () => {
    if (!user) return;

    try {
      const reportsCollection = collection(db, 'reports');
      const q = query(reportsCollection, where("userId", "==", user.uid));
      const reportSnapshot = await getDocs(q);
      const reportsList = reportSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      reportsList.sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0));
      setReports(reportsList);
    } catch (err) {
      setError('Failed to fetch reports.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if(user){
      fetchReports();
    }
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
        fetchReports(); // Re-fetch reports after deletion
      } catch (error) {
        console.error("Error deleting report: ", error);
      }
      closeConfirmationModal();
    }
  };

  return (
    <div className="flex flex-col md:flex-row h-screen bg-gray-50">
      <Navbar />
      <main className="flex-1 p-4 md:p-10 overflow-auto">
        <header className="flex items-center mb-8">
           <button onClick={() => navigate('/dashboard')} className="p-2 rounded-full hover:bg-gray-100 mr-4">
              <ChevronLeft className="w-6 h-6 text-gray-600" />
           </button>
           <h1 className="text-3xl font-bold">Saved Reports</h1>
        </header>

        {loading && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="p-6 rounded-lg border-2 border-gray-200 bg-white animate-pulse h-52"></div>
              ))}
            </div>
        )}
        {error && <p className="text-red-500">{error}</p>}

        {!loading && !error && reports.length === 0 && (
          <div className="text-center py-16">
            <FileText className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No reports found</h3>
            <p className="mt-1 text-sm text-gray-500">Generate a new report to get started.</p>
          </div>
        )}

        {!loading && !error && reports.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reports.map(report => (
              <SavedReportCard 
                key={report.id}
                report={report}
                onDelete={openConfirmationModal}
              />
            ))}
          </div>
        )}
      </main>
      <ConfirmationModal 
        isOpen={isModalOpen}
        onClose={closeConfirmationModal}
        onConfirm={handleConfirmDelete}
        title="Are you sure?"
        message="This action will permanently delete the report. This cannot be undone."
      />
    </div>
  );
};

export default SavedReportsPage;
