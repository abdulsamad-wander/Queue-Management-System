import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { NavLink, useNavigate } from "react-router-dom";
import { Loader2 } from "lucide-react";
// import { getData } from "../context/userContext";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
//   const {setUser}  = getData();
const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await axios.post("http://localhost:8000/user/forgetPass", {
        email,
      });

      if (res.data.success) {
        // setUser(res.data.user)
        navigate(`/verify-otp/${email}`)
        toast.success(res.data.message);
        setEmail("");
      } else {
        toast.error("Failed to send reset link");
      }
    } catch (err) {
      console.log(err);
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-800 flex flex-col justify-center items-center text-white">
      <h1 className="text-3xl font-bold text-green-500">Forgot Password</h1>
      <p className="mt-2 text-sm">Enter your email to receive a reset link</p>

      <form
        className="bg-white text-black max-w-md w-full mt-5 p-6 rounded-lg shadow-lg"
        onSubmit={handleSubmit}
      >
        <label className="block mb-2 font-semibold">Email</label>
        <input
          type="email"
          placeholder="Enter your email"
          required
          className="w-full border rounded-lg px-3 py-2 border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button
          type="submit"
          disabled={loading}
          className={`w-full text-white py-2 rounded-xl mt-4 flex items-center justify-center ${
            loading ? "bg-blue-400 cursor-not-allowed" : "bg-blue-500 hover:bg-blue-600"
          }`}
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Sending Reset Link...
            </>
          ) : (
            "Send Reset Link"
          )}
        </button>

        <p className="mt-3 text-sm text-center">
          Back to{" "}
          <NavLink to="/login" className="text-blue-600 underline">
            Login
          </NavLink>
        </p>
      </form>
    </div>
  );
}
