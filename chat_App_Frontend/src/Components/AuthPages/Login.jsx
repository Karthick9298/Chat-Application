import React, { useState , useEffect} from "react";
import { useNavigate } from "react-router-dom";
import { apiRequest } from "../../Utils/api";
import { useAuth } from "../../Context/AuthContext/AuthProvider";

function Login({ onSwitchToSignUp }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // const { setUser } = useAuth();
  const { user, setUser } = useAuth();

  useEffect(() => {
    if (user) {
      navigate("/chat");
    }
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    
    // Input validation
    if (!email || !password) {
      setError("All fields are required");
      return;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address");
      return;
    }
    
    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }
    
    try {
      const result = await apiRequest("http://localhost:5000/api/auth/login", "POST", { email, password });
      console.log(result);
      const userRes = await apiRequest("http://localhost:5000/api/users/me", "GET");
      setUser(userRes.data.user); // set user in context 
    }
    catch (err) {
      setError(err.message || "Login failed. Please check your credentials.");
    }
  };

  return (

    <div className="w-full max-w-sm mx-auto  rounded-2xl shadow-2xl p-10 border border-blue-100 backdrop-blur-md relative overflow-hidden">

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
        <h2 className="text-3xl font-extrabold text-center mb-8 text-black-700 drop-shadow">
          Welcome Back
        </h2>
        {error && (
          <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg text-sm">
            {error}
          </div>
        )}
        <form onSubmit={handleSubmit} className="space-y-6">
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
                autoComplete="current-password"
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
            Log In
          </button>
        </form>
        <div className="mt-8 text-center">
          <span className="text-gray-600">Don't have an account?</span>
          <button
            className="ml-2 text-blue-600 hover:underline font-semibold transition"
            // onClick={...} // Add navigation logic here
            onClick={onSwitchToSignUp}
          >
            Sign Up
          </button>
        </div>
      </div>
    </div>
  );
}

export default Login;