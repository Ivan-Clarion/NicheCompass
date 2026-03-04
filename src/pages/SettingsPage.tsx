import Navbar from "../components/dashboard/Navbar";
import Header from "../components/profile/Header";
import Profile from "../components/profile/Profile";
import Membership from "../components/profile/Membership";
import Preferences from "../components/profile/Preferences";
import AccountActions from "../components/profile/AccountActions";

const SettingsPage = () => {
  return (
    <div className="flex h-screen bg-white">
      <Navbar />
      <main className="flex-1 p-12 overflow-auto">
        <Header />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mt-8">
          <div className="lg:col-span-1">
            <Profile />
            <Membership />
          </div>
          <div className="lg:col-span-2">
            <Preferences />
            <AccountActions />
          </div>
        </div>
      </main>
    </div>
  );
};

export default SettingsPage;
