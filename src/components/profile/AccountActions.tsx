import { useState } from "react";
import { Lock, Shield, LogOut, UserPlus } from "lucide-react";
import { signOut } from "firebase/auth";
import { auth } from "../../lib/firebase";
import { useNavigate } from "react-router-dom";
import ChangePasswordModal from "./ChangePasswordModal";
import PrivacyPolicyModal from "./PrivacyPolicyModal";

const AccountActions = () => {
  const navigate = useNavigate();
  const [isChangePasswordModalOpen, setChangePasswordModalOpen] = useState(false);
  const [isPrivacyModalOpen, setPrivacyModalOpen] = useState(false);

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  return (
    <>
      <div className="bg-white rounded-2xl shadow-lg p-8 mt-8">
        <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
            <UserPlus className="w-6 h-6 text-pink-500" />
            Account Actions
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <button 
            onClick={() => setChangePasswordModalOpen(true)} 
            className="flex items-center justify-center gap-3 bg-white border border-gray-200 hover:bg-gray-50 text-gray-800 font-bold py-6 px-6 rounded-xl transition-colors"
          >
            <Lock className="w-5 h-5 text-gray-500" />
            Change Password
          </button>
          <button 
            onClick={() => setPrivacyModalOpen(true)} 
            className="flex items-center justify-center gap-3 bg-white border border-gray-200 hover:bg-gray-50 text-gray-800 font-bold py-6 px-6 rounded-xl transition-colors"
          >
            <Shield className="w-5 h-5 text-gray-500" />
            Privacy Policy
          </button>
        </div>
        <button 
          onClick={handleLogout} 
          className="w-full flex items-center justify-center gap-3 bg-red-50 hover:bg-red-100 text-red-600 font-bold py-4 px-6 rounded-xl transition-colors"
        >
          <LogOut className="w-5 h-5" />
          LOGOUT ACCOUNT
        </button>
      </div>
      {isChangePasswordModalOpen && <ChangePasswordModal setIsModalOpen={setChangePasswordModalOpen} />}
      {isPrivacyModalOpen && <PrivacyPolicyModal setIsModalOpen={setPrivacyModalOpen} />}
    </>
  );
};

export default AccountActions;
