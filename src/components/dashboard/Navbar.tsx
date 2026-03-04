import { LayoutDashboard, Save, Settings, Menu, X } from "lucide-react";
import Logo from "../../assets/logo/Logo2.png";
import { useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../../lib/useAuth";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const getLinkClass = (path) => {
    return location.pathname === path
      ? "flex items-center gap-3 px-4 py-3 bg-yellow-100 rounded-lg text-yellow-800 font-bold"
      : "flex items-center gap-3 px-4 py-3 text-gray-600 font-bold hover:bg-gray-100 rounded-lg";
  };

  const navLinks = (
    <nav className="flex flex-col gap-4">
      <div onClick={() => navigate("/dashboard")} className={getLinkClass("/dashboard") + " cursor-pointer"}>
        <LayoutDashboard className="w-5 h-5" />
        Dashboard
      </div>
      <div onClick={() => navigate("/saved-reports")} className={getLinkClass("/saved-reports") + " cursor-pointer"}>
        <Save className="w-5 h-5" />
        Saved Reports
      </div>
      <div onClick={() => navigate("/settings")} className={getLinkClass("/settings") + " cursor-pointer"}>
        <Settings className="w-5 h-5" />
        Settings
      </div>
    </nav>
  );

  return (
    <>
      {/* Mobile Navbar */}
      <div className="md:hidden flex items-center justify-between p-4 bg-white border-b border-gray-200 fixed top-0 left-0 right-0 z-50">
        <div className="cursor-pointer" onClick={() => navigate("/")}>
          <img src={Logo} alt="Niche Compass" className="h-10" />
        </div>
        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="z-50">
          {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden bg-white p-6 absolute top-16 left-0 right-0 z-40 transform transition-all duration-300 ease-in-out ${
          isMenuOpen
            ? "translate-y-0 opacity-100"
            : "-translate-y-4 opacity-0 pointer-events-none"
        }`}>
        {navLinks}
        <div className="mt-6 pt-6 border-t border-gray-200">
          <div className="flex items-center gap-3 mb-4">
            <img src={user?.photoURL || '/default-avatar.svg'} alt={user?.displayName || "User"} className="w-10 h-10 rounded-full" />
            <div>
              <p className="font-bold">{user?.displayName || "User"}</p>
              <p className="text-sm text-gray-500">Pro Plan</p>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop Sidebar */}
      <div className="hidden md:flex flex-col h-full bg-white border-r border-gray-200 w-64 p-6">
        <div className="mb-10 cursor-pointer" onClick={() => navigate("/")}>
          <img src={Logo} alt="Niche Compass" className="h-12" />
        </div>
        {navLinks}
        <div className="mt-auto">
          <div className="flex items-center gap-3 mb-4">
            <img src={user?.photoURL || '/default-avatar.svg'} alt={user?.displayName || "User"} className="w-10 h-10 rounded-full" />
            <div>
              <p className="font-bold">{user?.displayName || "User"}</p>
              <p className="text-sm text-gray-500">Pro Plan</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
