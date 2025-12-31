import { useState } from "react";
import axios from "axios";
import { Loader2, Eye, EyeOff } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";

export default function ChangePassword() {
  const { email } = useParams();
  const navigate = useNavigate();

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState({ new: false, confirm: false });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const toggleShow = (field) => setShowPassword(prev => ({ ...prev, [field]: !prev[field] }));

  const handleSubmit = async () => {
    setError(""); setSuccess("");
    if (!newPassword || !confirmPassword) return setError("Please fill in all fields");
    if (newPassword !== confirmPassword) return setError("Passwords do not match");

    try {
      setIsLoading(true);
      const res = await axios.post(`http://localhost:8000/user/changePass/${email}`, { newPassword, confirmPassword });
      if (res.data.success) {
        setSuccess(res.data.message || "Password changed successfully!");
        setTimeout(() => navigate("/login"), 2000);
      } else setError(res.data.message || "Failed to change password");
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    } finally { setIsLoading(false); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 px-4">
      <div className="bg-gray-800 shadow-lg rounded-xl p-6 max-w-md w-full">
        <h2 className="text-3xl font-bold mb-2 text-center text-green-400">Change Password</h2>
        <p className="text-sm text-gray-300 text-center mb-6">
          Set a new password for <span className="font-semibold text-white">{email}</span>
        </p>

        {error && <p className="text-red-500 text-center mb-4">{error}</p>}
        {success && <p className="text-green-500 text-center mb-4">{success}</p>}

        {/* New Password */}
        <div className="mb-4 relative">
          <input
            type={showPassword.new ? "text" : "password"}
            placeholder="New Password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="w-full rounded-lg border border-gray-600 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400 pr-10 bg-gray-700 text-white"
          />
          <button
            type="button"
            onClick={() => toggleShow("new")}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 p-1"
          >
            {showPassword.new ? <EyeOff className="w-5 h-5 text-gray-300" /> : <Eye className="w-5 h-5 text-gray-300" />}
          </button>
        </div>

        {/* Confirm Password */}
        <div className="mb-6 relative">
          <input
            type={showPassword.confirm ? "text" : "password"}
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="w-full rounded-lg border border-gray-600 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400 pr-10 bg-gray-700 text-white"
          />
          <button
            type="button"
            onClick={() => toggleShow("confirm")}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 p-1"
          >
            {showPassword.confirm ? <EyeOff className="w-5 h-5 text-gray-300" /> : <Eye className="w-5 h-5 text-gray-300" />}
          </button>
        </div>

        {/* Submit Button */}
        <button
          type="button"
          disabled={isLoading}
          onClick={handleSubmit}
          className={`w-full py-3 rounded-lg flex justify-center items-center text-white font-medium ${
            isLoading ? "bg-green-500 cursor-not-allowed" : "bg-green-600 hover:bg-green-500"
          }`}
        >
          {isLoading ? <><Loader2 className="w-5 h-5 mr-2 animate-spin" /> Changing...</> : "Change Password"}
        </button>
      </div>
    </div>
  );
}
