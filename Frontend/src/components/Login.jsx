import { useState } from "react";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import axios from "axios";
import { toast } from "sonner";
import { NavLink, useNavigate } from "react-router-dom";
import { getData } from "../context/userContext.jsx";

export default function Login() {
  const { setUser } = getData();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const handelChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setIsLoading(true);
      const res = await axios.post(`http://localhost:8000/user/login`, formData, {
        headers: {
          "Content-Type": "application/json"
        }
      });

      if (res.data.success) {
        navigate('/');
        setUser(res.data.user);
        localStorage.setItem("accessToken", res.data.accessToken);
        toast.success(res.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error("Login failed. Please check your credentials.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-tr from-gray-900 via-gray-800 to-gray-900 text-white">
      <div className="w-full md:mt-10 md:mb-10 mt-4 mb-4  max-w-md p-8 bg-gray-900/70 backdrop-blur-md rounded-3xl shadow-xl border border-gray-700">
        <h1 className="text-center text-3xl font-bold text-green-400 mb-2 font-sans">
          Login to Your Account
        </h1>
        <p className="text-center text-gray-300 mb-6 text-sm">
          Access your NADRA queue management system
        </p>

        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          {/* Email */}
          <div className="flex flex-col">
            <label className="mb-1 font-medium">Email</label>
            <input
              type="text"
              name="email"
              value={formData.email}
              onChange={handelChange}
              placeholder="Enter your email"
              required
              className="px-4 py-3 rounded-xl border border-gray-600 bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-green-400"
            />
          </div>

          {/* Password */}
          <div className="flex flex-col relative">
            <label className="mb-1 font-medium flex justify-between items-center">
              <span>Password</span>
              <NavLink to="/forgot-password" className="text-sm text-green-400 hover:underline">
                Forgot Password?
              </NavLink>
            </label>
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={formData.password}
              onChange={handelChange}
              placeholder="Enter your password"
              required
              className="px-4 py-3 rounded-xl border border-gray-600 bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-green-400 pr-10"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-[65%] -translate-y-1/2 text-gray-400 hover:text-white"
            >
              {showPassword ? <EyeOff /> : <Eye />}
            </button>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="mt-2 w-full py-3 rounded-xl bg-green-400 text-gray-900 font-semibold hover:bg-green-500 transition-all flex justify-center items-center gap-2"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <Loader2 className="animate-spin w-5 h-5" /> Logging in...
              </>
            ) : (
              "Login"
            )}
          </button>

          <p className="text-center text-gray-400 text-sm mt-2">
            Don't have an account?{" "}
            <NavLink to="/signup" className="text-green-400 hover:underline">
              Register
            </NavLink>
          </p>
        </form>
      </div>
    </div>
  );
}
