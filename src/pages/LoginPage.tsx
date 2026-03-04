import { Eye } from "lucide-react";

const LoginPage = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#FDFCF7]">
      <div className="absolute top-8">
        <h1 className="text-5xl font-bold">NICHE COMPASS</h1>
      </div>

      <div className="w-full max-w-sm p-8 space-y-6 bg-white border border-black rounded-lg">
        <div className="text-center">
          <h2 className="text-2xl font-bold">WELCOME BACK</h2>
          <p className="text-xs text-gray-500">
            ENTER YOUR CREDENTIALS TO ACCESS YOUR ACCOUNT.
          </p>
        </div>
        <form className="space-y-4">
          <div>
            <label
              htmlFor="email"
              className="text-xs font-bold text-gray-700"
            >
              EMAIL
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              className="block w-full px-3 py-2 mt-1 placeholder-gray-400 border border-gray-300 rounded-md shadow-sm appearance-none focus:outline-none focus:ring-black focus:border-black sm:text-sm"
              placeholder="your@email.com"
            />
          </div>
          <div>
            <div className="flex items-center justify-between">
              <label
                htmlFor="password"
                className="text-xs font-bold text-gray-700"
              >
                PASSWORD
              </label>
              <a
                href="#"
                className="text-xs font-medium text-black hover:underline"
              >
                FORGOT PASSWORD?
              </a>
            </div>
            <div className="relative mt-1">
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                className="block w-full px-3 py-2 placeholder-gray-400 border border-gray-300 rounded-md shadow-sm appearance-none focus:outline-none focus:ring-black focus:border-black sm:text-sm"
                placeholder="**********"
              />
              <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                <Eye className="w-5 h-5 text-gray-400" />
              </div>
            </div>
          </div>
          <div>
            <button
              type="submit"
              className="w-full px-4 py-3 font-bold text-center text-black bg-yellow-400 border border-black rounded-md hover:bg-yellow-500"
            >
              LOGIN
            </button>
          </div>
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 text-gray-500 bg-white">OR</span>
            </div>
          </div>
          <div>
            <button
              type="submit"
              className="flex items-center justify-center w-full px-4 py-3 font-bold text-center text-black bg-pink-500 border border-black rounded-md hover:bg-pink-600"
            >
              <img
                src="https://developers.google.com/identity/images/g-logo.png"
                alt="Google"
                className="w-5 h-5 mr-2"
              />
              LOGIN WITH GOOGLE
            </button>
          </div>
        </form>
        <div className="text-sm text-center">
          <p className="text-gray-500">
            Don't have an account?{" "}
            <a href="#" className="font-bold text-black underline hover:text-gray-800">
              SIGN UP
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;