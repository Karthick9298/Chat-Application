import React, { useState , useEffect} from "react";
import { apiRequest } from "../../Utils/api";
import { useAuth } from "../../Context/AuthContext/AuthProvider";
import { useNavigate } from "react-router-dom"

function SignUp({ onSwitchToLogin }) {
  const [step, setStep] = useState(1);
  const [error, setError] = useState("");
    const { user, setUser } = useAuth();
  const navigate = useNavigate();

  // Step 1 fields
  const [email, setEmail] = useState("");
  const [phoneNo, setPhoneNo] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // Step 2 fields
  const [username, setUsername] = useState("");
  const [bio, setBio] = useState("");

  useEffect(() => {
    if (user) {
      navigate("/chat");
    }
  }, [user, navigate]);  

  const handleNext = (e) => {
    e.preventDefault();
    setStep(2);
  };

  const handleBack = (e) => {
    e.preventDefault();
    setStep(1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const result = await apiRequest("http://localhost:5000/api/auth/register", "POST", { email, phoneNo, password, username, bio });
      console.log(result);
      const userRes = await apiRequest("http://localhost:5000/api/users/me", "GET");
      setUser(userRes.data.user);
    }
    catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="w-full max-w-sm mx-auto bg-white/90 rounded-2xl shadow-2xl p-10 border border-blue-100 backdrop-blur-md">

      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: "url('/Assets/BackgroundForm.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.5, // Set your desired background opacity here
        }}
      />

      <div className="relative z-10">

        <h2 className="text-3xl font-extrabold text-center mb-8 text-blue-700 drop-shadow">
          Create Account
        </h2>
        <form onSubmit={step === 1 ? handleNext : handleSubmit} className="space-y-6">
          {step === 1 ? (
            <>
              <div>
                <label className="block text-gray-700 mb-2 font-semibold" htmlFor="email">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  className="w-full px-4 py-2 border-2 border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 bg-blue-50 placeholder-gray-400 transition"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2 font-semibold" htmlFor="phone">
                  Phone Number
                </label>
                <input
                  id="phone"
                  type="tel"
                  className="w-full px-4 py-2 border-2 border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 bg-blue-50 placeholder-gray-400 transition"
                  value={phoneNo}
                  onChange={(e) => setPhoneNo(e.target.value)}
                  required
                  placeholder="123-456-7890"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2 font-semibold" htmlFor="password">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    className="w-full px-4 py-2 border-2 border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 bg-blue-50 placeholder-gray-400 transition"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    autoComplete="new-password"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-2.5 text-blue-500 hover:text-blue-700 text-lg"
                    onClick={() => setShowPassword((prev) => !prev)}
                    tabIndex={-1}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? "🙈" : "👁️"}
                  </button>
                </div>
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white py-2.5 rounded-lg font-bold shadow-md hover:from-blue-600 hover:to-purple-600 transition"
              >
                Next
              </button>
            </>
          ) : (
            <>
              <div>
                <label className="block text-gray-700 mb-2 font-semibold" htmlFor="username">
                  Username
                </label>
                <input
                  id="username"
                  type="text"
                  className="w-full px-4 py-2 border-2 border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 bg-blue-50 placeholder-gray-400 transition"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  placeholder="Your username"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2 font-semibold" htmlFor="bio">
                  Bio
                </label>
                <textarea
                  id="bio"
                  className="w-full px-4 py-2 border-2 border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 bg-blue-50 placeholder-gray-400 transition resize-none"
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  rows={2}
                  placeholder="Tell us about yourself"
                />
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  className="w-1/2 bg-gray-200 text-gray-700 py-2.5 rounded-lg font-bold shadow-md hover:bg-gray-300 transition"
                  onClick={handleBack}
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="w-1/2 bg-gradient-to-r from-blue-500 to-purple-500 text-white py-2.5 rounded-lg font-bold shadow-md hover:from-blue-600 hover:to-purple-600 transition"
                >
                  Sign Up
                </button>
              </div>
            </>
          )}
        </form>
        <div className="mt-8 text-center">
          <span className="text-gray-600">Already have an account?</span>
          <button
            className="ml-2 text-blue-600 hover:underline font-semibold transition"
            onClick={onSwitchToLogin}
          >
            Log In
          </button>
        </div>
      </div>
    </div>
  );
}

export default SignUp;