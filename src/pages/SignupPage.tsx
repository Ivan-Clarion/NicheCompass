import { ArrowRight, Eye, EyeOff } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Logo from "../assets/logo/Logo2.png";
import { useState } from "react";
import { createUserWithEmailAndPassword, signInWithPopup, GoogleAuthProvider, updateProfile } from "firebase/auth";
import { auth } from "../lib/firebase";

const SignupPage = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSignup = async (e) => {
    e.preventDefault();
    if (!termsAccepted) {
      setError("You must accept the terms and conditions.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(userCredential.user, { displayName: name });
      navigate("/dashboard");
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignup = async () => {
    if (!termsAccepted) {
      setError("You must accept the terms and conditions.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      navigate("/dashboard");
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#FDFCF7] relative overflow-hidden py-12">
      {/* Decorative shapes */}
      <div className="absolute top-1/4 left-20 w-24 h-24 bg-[#FFD54F] border-4 border-black rotate-12 -z-10"></div>
      <div className="absolute top-1/2 left-1/3 w-8 h-8 bg-[#2DFF9A] border-2 border-black rotate-[30deg] -z-10"></div>
      <div className="absolute bottom-1/4 right-20 w-24 h-24 bg-[#FF79C6] border-4 border-black -rotate-12 -z-10"></div>

      <div className="mb-8">
        <img src={Logo} alt="NICHE COMPASS" className="h-16 object-contain" />
      </div>

      <div className="w-full max-w-lg p-10 bg-white border-4 border-black shadow-[10px_10px_0px_0px_rgba(0,0,0,1)]">
        <div className="mb-8 text-left">
          <h2 className="text-4xl font-black tracking-tighter uppercase">
            JOIN THE <span className="text-[#2DFF9A]">TRIBE</span>
          </h2>
          <p className="text-sm font-bold text-gray-600 mt-2 tracking-wider">
            START YOUR JOURNEY TODAY.
          </p>
        </div>

        {error && <p className="text-red-500 text-center mb-4">{error}</p>}

        <form className="space-y-6" onSubmit={handleSignup}>
          <div>
            <label
              htmlFor="name"
              className="block text-xs font-black tracking-widest text-black mb-2 uppercase"
            >
              Your Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              className="block w-full px-4 py-4 border-2 border-black rounded-none placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#2DFF9A] font-bold text-lg"
              placeholder="ENTER YOUR FULL NAME"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-xs font-black tracking-widest text-black mb-2 uppercase"
            >
              Email Address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              className="block w-full px-4 py-4 border-2 border-black rounded-none placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#2DFF9A] font-bold text-lg"
              placeholder="NAME@COMPANY.COM"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-xs font-black tracking-widest text-black mb-2 uppercase"
            >
              Secure Password
            </label>
            <div className="relative">
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                required
                className="block w-full px-4 py-4 border-2 border-black rounded-none placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#2DFF9A] font-bold text-lg"
                placeholder="CREATE A STRONG PASSWORD"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button type="button" className="absolute inset-y-0 right-0 flex items-center pr-4" onClick={togglePasswordVisibility}>
                {showPassword ? <EyeOff className="w-6 h-6 text-black" /> : <Eye className="w-6 h-6 text-black" />}
              </button>
            </div>
          </div>

          <div className="flex items-center">
            <input
              id="terms"
              name="terms"
              type="checkbox"
              className="h-5 w-5 border-2 border-black text-[#2DFF9A] focus:ring-[#2DFF9A] cursor-pointer"
              checked={termsAccepted}
              onChange={(e) => setTermsAccepted(e.target.checked)}
            />
            <label htmlFor="terms" className="ml-3 block text-sm font-bold text-black tracking-wider">
              I AGREE TO THE TERMS & CONDITIONS
            </label>
          </div>

          <button
            type="submit"
            disabled={loading || !termsAccepted}
            className="w-full py-5 bg-[#2DFF9A] border-4 border-black font-black text-xl flex items-center justify-center gap-3 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all uppercase disabled:opacity-50"
          >
            {loading ? 'CREATING ACCOUNT...' : 'Create Account'} <ArrowRight className="w-6 h-6" />
          </button>

          <div className="relative flex items-center justify-center py-2">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t-2 border-black"></div>
            </div>
            <span className="relative px-4 bg-white font-black text-lg">OR</span>
          </div>

          <button
            type="button"
            onClick={handleGoogleSignup}
            disabled={loading || !termsAccepted}
            className="w-full py-4 bg-[#FF79C6] border-4 border-black font-black text-xl flex items-center justify-center gap-3 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all disabled:opacity-50"
          >
            <img
              src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
              alt="Google"
              className="w-6 h-6"
            />
            {loading ? 'SIGNING UP...' : 'SIGN UP WITH GOOGLE'}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t-4 border-black text-center">
          <p className="font-black text-sm tracking-widest">
            ALREADY HAVE AN ACCOUNT?{" "}
            <button 
              onClick={() => navigate("/login")}
              className="underline decoration-4 hover:no-underline"
            >
              LOGIN HERE
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
