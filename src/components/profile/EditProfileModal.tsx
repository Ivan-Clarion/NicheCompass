import { useAuth } from "../../lib/useAuth";
import { useState, useRef } from "react";
import { auth, storage } from "../../lib/firebase";
import { updateProfile } from "firebase/auth";
import { ref, uploadBytesResumable, getDownloadURL } from "firebase/storage";

const EditProfileModal = ({ setIsModalOpen }) => {
    const { user } = useAuth();
    const [displayName, setDisplayName] = useState(user?.displayName);
    const [email, setEmail] = useState(user?.email);
    const [photo, setPhoto] = useState(null);
    const [isUploading, setIsUploading] = useState(false);
    const fileInputRef = useRef(null);

    const handleFileChange = (e) => {
        if (e.target.files[0]) {
            const file = e.target.files[0];
            setPhoto(file);
        }
    };

    const handleUpdateProfile = async (e) => {
        e.preventDefault();
        if (!user) return;
    
        setIsUploading(true);
    
        try {
            let photoURL = user.photoURL;
    
            if (photo) {
                const storageRef = ref(storage, `avatars/${user.uid}/${photo.name}`);
                const uploadTask = uploadBytesResumable(storageRef, photo);
                const snapshot = await uploadTask;
                photoURL = await getDownloadURL(snapshot.ref);
            }
    
            await updateProfile(auth.currentUser, { 
                displayName, 
                photoURL
            });
    
            setIsModalOpen(false);
            window.location.reload();
        } catch (error) {
            console.error("Error updating profile: ", error);
        } finally {
            setIsUploading(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
            <div className="bg-white rounded-lg p-8 max-w-md w-full">
                <h2 className="text-2xl font-bold mb-6">Edit Profile</h2>
                <form onSubmit={handleUpdateProfile}>
                    <div className="flex items-center mb-6">
                        <img src={user?.photoURL || '/default-avatar.svg'} alt="Profile" className="w-20 h-20 rounded-full object-cover"/>
                        <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept="image/*"/>
                        <button type="button" onClick={() => fileInputRef.current.click()} className="ml-4 px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500">
                            Upload new profile
                        </button>
                    </div>
                    <div className="mb-4">
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
                        <input
                            type="text"
                            id="name"
                            value={displayName}
                            onChange={(e) => setDisplayName(e.target.value)}
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-pink-500 focus:border-pink-500 sm:text-sm"
                        />
                    </div>
                    <div className="mb-6">
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
                        <input
                            type="email"
                            id="email"
                            value={email}
                            readOnly
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-pink-500 focus:border-pink-500 sm:text-sm bg-gray-50"
                        />
                    </div>
                    <div className="flex justify-end gap-4">
                        <button
                            type="button"
                            onClick={() => setIsModalOpen(false)}
                            className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={isUploading}
                            className="px-4 py-2 text-sm font-medium text-white bg-pink-500 rounded-md hover:bg-pink-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500 disabled:bg-pink-300"
                        >
                            {isUploading ? 'Saving...' : 'Save Changes'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EditProfileModal;
