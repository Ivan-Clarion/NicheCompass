import { Eye, EyeOff } from "lucide-react";
import Logo from "../assets/logo/Logo2.png";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { signInWithEmailAndPassword, signInWithPopup, GoogleAuthProvider } from "firebase/auth";
import { auth } from "../lib/firebase";

const LoginPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/dashboard");
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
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
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#FDFCF7] relative overflow-hidden">
      {/* Decorative squares */}
      <div className="absolute top-20 right-20 w-16 h-16 bg-[#FF79C6] border-2 border-black rotate-12 -z-10"></div>
      <div className="absolute bottom-10 left-10 w-16 h-16 bg-[#FFD54F] border-2 border-black -rotate-12 -z-10"></div>

      <div className="mb-8">
        <img 
          src={Logo} 
          alt="NICHE COMPASS" 
          className="h-32 object-contain"
        />
      </div>

      <div className="w-full max-w-md p-8 bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-black tracking-tight">WELCOME BACK</h2>
          <p className="text-sm font-bold text-gray-600 mt-2">
            ENTER YOUR CREDENTIALS TO ACCESS YOUR ACCOUNT.
          </p>
        </div>

        {error && <p className="text-red-500 text-center mb-4">{error}</p>}

        <form className="space-y-6" onSubmit={handleLogin}>
          <div>
            <label
              htmlFor="email"
              className="block text-xs font-black tracking-widest text-black mb-2"
            >
              EMAIL
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              className="block w-full px-4 py-3 border-2 border-black rounded-none placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 font-bold"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label
                htmlFor="password"
                className="text-xs font-black tracking-widest text-black"
              >
                PASSWORD
              </label>
              <button
                type="button"
                onClick={() => navigate("/reset-password")}
                className="text-xs font-black tracking-widest text-black underline hover:no-underline"
              >
                FORGOT PASSWORD?
              </button>
            </div>
            <div className="relative">
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                required
                className="block w-full px-4 py-3 border-2 border-black rounded-none placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 font-bold"
                placeholder="********"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button type="button" className="absolute inset-y-0 right-0 flex items-center pr-4" onClick={togglePasswordVisibility}>
                {showPassword ? <EyeOff className="w-5 h-5 text-black" /> : <Eye className="w-5 h-5 text-black" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-[#FFD54F] border-4 border-black font-black text-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all disabled:opacity-50"
          >
            {loading ? 'LOGGING IN...' : 'LOGIN'}
          </button>

          <div className="relative flex items-center justify-center py-2">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t-2 border-black"></div>
            </div>
            <span className="relative px-4 bg-white font-black text-lg">OR</span>
          </div>

          <button
            type="button"
            disabled={loading}
            onClick={handleGoogleLogin}
            className="w-full py-4 bg-[#FF79C6] border-4 border-black font-black text-xl flex items-center justify-center gap-3 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all disabled:opacity-50"
          >
            <img
              src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
              alt="Google"
              className="w-6 h-6"
            />
            {loading ? 'LOGGING IN...' : 'LOGIN WITH GOOGLE'}
          </button>
        </form>
      </div>

      <div className="mt-8">
        <p className="font-bold text-lg">
          Don't have an account?{" "}
          <button 
            onClick={() => navigate("/signup")}
            className="font-black underline decoration-2"
          >
            SIGN UP
          </button>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
