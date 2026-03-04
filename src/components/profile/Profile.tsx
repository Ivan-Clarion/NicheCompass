import { useAuth } from "../../lib/useAuth";
import { Avatar, AvatarFallback, AvatarImage } from "@radix-ui/react-avatar";
import { useState } from "react";
import EditProfileModal from "./EditProfileModal";

const Profile = () => {
  const { user, loading } = useAuth();
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
        <div className="bg-white rounded-2xl shadow-lg p-8 flex flex-col items-center text-center">
          <div className="relative mb-4">
            <Avatar className="w-24 h-24 border-4 border-white rounded-full">
              <AvatarImage src={user?.photoURL || "/default-avatar.svg"} className="rounded-full" />
              <AvatarFallback>U</AvatarFallback>
            </Avatar>
            <button onClick={() => setIsModalOpen(true)} className="absolute bottom-0 right-0 bg-pink-500 rounded-full p-2 hover:bg-pink-600 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" viewBox="0 0 20 20" fill="currentColor">
                <path d="M17.414 2.586a2 2 0 00-2.828 0L7 10.172V13h2.828l7.586-7.586a2 2 0 000-2.828z" />
                <path fillRule="evenodd" d="M2 6a2 2 0 012-2h4a1 1 0 010 2H4v10h10v-4a1 1 0 112 0v4a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
          {loading ? (
            <p>Loading...</p>
          ) : (
            <>
              <h4 className="text-2xl font-bold">{user?.displayName || "Anonymous"}</h4>
              <p className="text-gray-500 text-sm">{user?.email}</p>
            </>
          )}
          <button onClick={() => setIsModalOpen(true)} className="mt-6 bg-gray-800 text-white font-semibold py-3 px-8 rounded-full hover:bg-gray-900 transition-colors">
            Edit Profile
          </button>
        </div>
        {isModalOpen && <EditProfileModal setIsModalOpen={setIsModalOpen} />}
    </>
  );
};

export default Profile;
