import Navbar from "../components/dashboard/Navbar";
import Header from "../components/dashboard/Header";
import StartNewAnalysis from "../components/dashboard/StartNewAnalysis";
import RecentReports from "../components/dashboard/RecentReports";

const DashboardPage = () => {
  return (
    <div className="flex flex-col md:flex-row h-screen bg-gray-50">
      <Navbar />
      <main className="flex-1 p-4 md:p-10 overflow-auto">
        <Header />
        <div className="mt-8">
          <StartNewAnalysis />
        </div>
        <div className="mt-8">
          <RecentReports />
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
