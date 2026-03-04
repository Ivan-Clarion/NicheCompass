import { ArrowLeft, ArrowRight, RefreshCw } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Logo from "../assets/logo/Logo2.png";
import { useState } from "react";
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "../lib/firebase";

const ResetPasswordPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await sendPasswordResetEmail(auth, email);
      setEmailSent(true);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#FDFCF7] relative overflow-hidden py-12">
      <header className="absolute top-0 left-0 w-full flex justify-between items-center px-10 py-4">
        <img src={Logo} alt="NICHE COMPASS" className="h-12 object-contain" />
        <div className="flex items-center gap-8">
          <a href="#features" className="text-[#111111] text-sm font-bold cursor-pointer hover:opacity-80">
            FEATURES
          </a>
          <a href="#pricing" className="text-[#111111] text-sm font-bold cursor-pointer hover:opacity-80">
            PRICING
          </a>
          <a href="#about" className="text-[#111111] text-sm font-bold cursor-pointer hover:opacity-80">
            ABOUT
          </a>
          <button 
            onClick={() => navigate('/login')}
            className="bg-white text-black text-sm font-black rounded-none cursor-pointer px-6 py-2.5 border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all"
          >
            LOGIN
          </button>
        </div>
      </header>

      <div className="w-full max-w-lg p-10 bg-white border-4 border-black shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] text-center">
        <div className="mb-8 flex justify-center">
          <div className="w-16 h-16 bg-white border-4 border-black rounded-full flex items-center justify-center">
            <RefreshCw className="w-8 h-8 text-black" />
          </div>
        </div>

        <h2 className="text-5xl font-black tracking-tighter uppercase mb-4">
          RESET PASSWORD
        </h2>

        {emailSent ? (
          <p className="text-base font-medium text-green-600 mb-8 max-w-sm mx-auto">
            An email has been sent to {email} with instructions to reset your password.
          </p>
        ) : (
          <p className="text-base font-medium text-gray-600 mb-8 max-w-sm mx-auto">
            Enter your email and we'll send you a link to get back into your account.
          </p>
        )}

        {error && <p className="text-red-500 text-center mb-4">{error}</p>}

        <form className="space-y-6" onSubmit={handleResetPassword}>
          <div>
            <label
              htmlFor="email"
              className="block text-xs font-black tracking-widest text-black mb-2 uppercase text-left"
            >
              Email Address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              className="block w-full px-4 py-4 border-2 border-black rounded-none placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 font-bold text-lg"
              placeholder="YOUR@EMAIL.COM"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <button
            type="submit"
            disabled={loading || emailSent}
            className="w-full py-5 bg-yellow-400 border-4 border-black font-black text-xl flex items-center justify-center gap-3 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all uppercase disabled:opacity-50"
          >
            {loading ? 'SENDING...' : 'SEND RESET LINK'} <ArrowRight className="w-6 h-6" />
          </button>
        </form>

        <div className="mt-8 pt-6">
          <button 
            onClick={() => navigate("/login")}
            className="font-black text-sm tracking-widest flex items-center justify-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" /> BACK TO LOGIN
          </button>
        </div>
      </div>

      <footer className="absolute bottom-0 w-full py-4">
        <div className="flex justify-center items-center gap-4 mb-4">
          <div className="w-8 h-8 bg-orange-500 border-2 border-black"></div>
          <div className="w-8 h-8 bg-yellow-400 border-2 border-black"></div>
          <div className="w-8 h-8 bg-black border-2 border-black"></div>
        </div>
        <p className="text-xs font-bold text-gray-600 text-center">
          © 2024 NICHECOMPASS – NAVIGATE YOUR MARKET.
        </p>
      </footer>
    </div>
  );
};

export default ResetPasswordPage;
