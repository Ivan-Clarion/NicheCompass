import { useState } from "react";
import { Moon, Mail, Bell } from "lucide-react";

const Switch = ({ checked, onChange }) => (
  <button
    type="button"
    className={`${checked ? 'bg-pink-500' : 'bg-gray-200'} relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-offset-2`}
    role="switch"
    aria-checked={checked}
    onClick={onChange}
  >
    <span
      aria-hidden="true"
      className={`${checked ? 'translate-x-5' : 'translate-x-0'} pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out`}
    />
  </button>
);

const Preferences = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(true);

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8">
      <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-pink-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.096 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
        App Preferences
      </h3>
      <div className="space-y-4">
        <div className="bg-gray-50 rounded-xl border p-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-gray-100 rounded-full">
                <Moon className="w-6 h-6 text-gray-500" />
            </div>
            <div>
              <p className="font-bold">Dark Mode</p>
              <p className="text-sm text-gray-500">Adjust the visual appearance of the app</p>
            </div>
          </div>
          <Switch checked={darkMode} onChange={() => setDarkMode(!darkMode)} />
        </div>
        <div className="bg-gray-50 rounded-xl border p-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-gray-100 rounded-full">
                <Mail className="w-6 h-6 text-gray-500" />
            </div>
            <div>
              <p className="font-bold">Email Notifications</p>
              <p className="text-sm text-gray-500">Receive reports and updates via email</p>
            </div>
          </div>
          <Switch checked={emailNotifications} onChange={() => setEmailNotifications(!emailNotifications)} />
        </div>
        <div className="bg-gray-50 rounded-xl border p-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-gray-100 rounded-full">
                <Bell className="w-6 h-6 text-gray-500" />
            </div>
            <div>
              <p className="font-bold">Push Notifications</p>
              <p className="text-sm text-gray-500">Real-time alerts in your browser</p>
            </div>
          </div>
          <Switch checked={pushNotifications} onChange={() => setPushNotifications(!pushNotifications)} />
        </div>
      </div>
    </div>
  );
};

export default Preferences;
