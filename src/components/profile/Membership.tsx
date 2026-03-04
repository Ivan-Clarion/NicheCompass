import { useAuth } from "../../lib/useAuth";
import { ShieldCheck } from "lucide-react";

const Membership = () => {
  const { user } = useAuth();

  return (
    <div className="bg-yellow-100 rounded-2xl p-8 mt-8 text-center">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-sm font-bold text-yellow-800">MEMBERSHIP</h3>
        <span className="bg-yellow-400 text-yellow-900 text-xs font-bold px-3 py-1 rounded-full">ACTIVE</span>
      </div>
      <p className="font-bold text-lg text-yellow-900">Current Plan: Pro Edition</p>
      <a href="#" className="mt-4 inline-flex items-center text-yellow-700 font-semibold hover:text-yellow-800">
        Manage Subscription
        <ShieldCheck className="ml-2 h-5 w-5" />
      </a>
    </div>
  );
};

export default Membership;
