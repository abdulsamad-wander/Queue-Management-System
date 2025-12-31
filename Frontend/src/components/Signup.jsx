import { useState } from "react";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import axios from "axios";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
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
      const res = await axios.post(`http://localhost:8000/user/register`, formData, {
        headers: {
          "Content-Type": "application/json"
        }
      });
      if (res.data.success) {
        navigate("/verify");
        toast.success(res.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error("Signup failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center  bg-gradient-to-tr from-gray-900 via-gray-800 to-gray-900 text-white">
      <div className="w-full max-w-md p-8 md:mt-10 md:mb-10 mt-4 mb-4  bg-gray-900/70 backdrop-blur-md rounded-3xl shadow-xl border border-gray-700">
        <h1 className="text-center text-3xl font-bold text-green-400 mb-2 font-sans">
          Create Your Account
        </h1>
        <p className="text-center text-gray-300 mb-6 text-sm">
          Start organizing your thoughts and ideas today
        </p>

        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          {/* Full Name */}
          <div className="flex flex-col">
            <label className="mb-1 font-medium">Full Name</label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handelChange}
              required
              placeholder="Enter your name"
              className="px-4 py-3 rounded-xl border border-gray-600 bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-green-400"
            />
          </div>

          {/* Email */}
          <div className="flex flex-col">
            <label className="mb-1 font-medium">Email</label>
            <input
              type="text"
              name="email"
              value={formData.email}
              onChange={handelChange}
              required
              placeholder="Enter your email"
              className="px-4 py-3 rounded-xl border border-gray-600 bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-green-400"
            />
          </div>

          {/* Password */}
          <div className="flex flex-col relative">
            <label className="mb-1 font-medium">Password</label>
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={formData.password}
              onChange={handelChange}
              required
              placeholder="Enter password"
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
                <Loader2 className="animate-spin w-5 h-5" /> Creating account...
              </>
            ) : (
              "Signup"
            )}
          </button>

          <p className="text-center text-gray-400 text-sm mt-2">
            Already have an account?{" "}
            <a className="text-green-400 hover:underline" href="/login">
              Login
            </a>
          </p>
        </form>
      </div>
    </div>
  );
}
