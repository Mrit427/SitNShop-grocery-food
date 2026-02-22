import React, { useState } from 'react'
import Heading from '../Heading/Heading'
import { useNavigate } from "react-router-dom";
import {motion} from "framer-motion"
import { FaEnvelope, FaLock } from 'react-icons/fa';

const AdminLogin = () => {


  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();


const handleSubmit = (e) => {
    e.preventDefault();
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
    } 

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-400 via-zinc-100 to-white">
        <motion.div initial={{opacity:0 ,y:100}}
              whileInView={{opacity:1 ,y:0}}
              transition={{type:"spring",
                          stiffness:200,
                          damping:10,
                          delay:0.5,
                          }}  className='max-w-[1400px] mx-auto px-10 py-10'>
                <Heading highlight="Login " heading="As Admin"/>
            
<div  className="w-[380px] bg-orange-100 rounded-2xl shadow-2xl p-6">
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
            
                          <button path="/AdminLayout"
                            type="submit"
                            className="w-full bg-orange-400 text-white py-3 rounded-xl"
                            disabled={loading}
                          >
                            {loading ? "Loading..." : "Login"}
                          </button>
                        </motion.form>
            

        </div></motion.div>
    </div>
  )
}

export default AdminLogin