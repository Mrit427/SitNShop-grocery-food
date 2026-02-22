import { useContext, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaUser, FaEnvelope, FaLock } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../AppContext/AppContext";

const AuthAnimated = () => {
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const {setshowUserLogin}=useContext(AppContext);
  const navigate = useNavigate(); 

  const handleSubmit = (e) => {
    e.preventDefault();
    if (mode === "login") {
      // Implement login logic (e.g., API call)
      if (email === "" || password === "") {
        setError("Please fill in all fields.");
      } else {
        setLoading(true);
        setError(""); // Reset error before submitting
        setTimeout(() => {
          setLoading(false);
          navigate("/");
        }, 2000);
      }
    } else {
      // Implement sign-up logic (e.g., API call)
      if (fullName === "" || email === "" || password === "") {
        setError("Please fill in all fields.");
      } else {
        setLoading(true);
        setError(""); // Reset error before submitting
        setTimeout(() => {
          setLoading(false);
          setMode("login"); // Switch to login form after successful signup
        }, 2000);
      }
    }
  };

  return (
    <div onClick={()=>setshowUserLogin(false)} className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-400 via-zinc-400 to-white">
      <div className="w-[380px] bg-orange-200 rounded-2xl shadow-2xl p-6">
        {/* Toggle */}
        <div className="flex bg-orange-100 rounded-xl p-1 mb-6">
          <button
            onClick={() => setMode("login")}
            className={`flex-1 py-2 rounded-lg font-semibold transition ${
              mode === "login" ? "bg-orange-300 shadow text-black" : "text-zinc-500"
            }`}
          >
            Sign In
          </button>
          <button
            onClick={() => setMode("signup")}
            className={`flex-1 py-2 rounded-lg font-semibold transition ${
              mode === "signup" ? "bg-orange-300 shadow text-black" : "text-zinc-500"
            }`}
          >
            Sign Up
          </button>
        </div>

        <AnimatePresence mode="wait">
          {mode === "login" ? (
            <motion.form
              key="login"
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 40 }}
              transition={{ duration: 0.4 }}
              className="space-y-4"
              onSubmit={handleSubmit}
            >
              <h2 className="text-2xl font-bold text-center">Welcome Back</h2>

              {error && <div className="text-red-500 text-center">{error}</div>}

              <div className="flex items-center border rounded-xl px-3">
                <FaEnvelope className="text-orange-400" />
                <input
                  type="email"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full p-3 outline-none"
                />
              </div>

              <div className="flex items-center border rounded-xl px-3">
                <FaLock className="text-orange-400" />
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full p-3 outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="ml-2"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>

              <button
                type="submit"
                className="w-full bg-orange-400 text-white py-3 rounded-xl"
                disabled={loading}
              >
                {loading ? "Loading..." : "Login"}
              </button>
            </motion.form>
          ) : (
            <motion.form
              key="signup"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.4 }}
              className="space-y-4"
              onSubmit={handleSubmit}
            >
              <h2 className="text-2xl font-bold text-center">Create Account</h2>

              {error && <div className="text-red-500 text-center">{error}</div>}

              <div className="flex items-center border rounded-xl px-3">
                <FaUser className="text-orange-400" />
                <input
                  type="text"
                  placeholder="Full Name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full p-3 outline-none"
                />
              </div>

              <div className="flex items-center border rounded-xl px-3">
                <FaEnvelope className="text-orange-400" />
                <input
                  type="email"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full p-3 outline-none"
                />
              </div>

              <div className="flex items-center border rounded-xl px-3">
                <FaLock className="text-orange-400" />
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full p-3 outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="ml-2"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>

              <button
                type="submit"
                className="w-full bg-orange-400 text-white py-3 rounded-xl"
                disabled={loading}
              >
                {loading ? "Loading..." : "Sign Up"}
              </button>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default AuthAnimated;
