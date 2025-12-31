import React, { useState, useEffect } from "react";

// Mock function to simulate API call
const fetchQueueStatus = (token) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Simulate queue positions dynamically
      const totalQueue = 20;
      const currentPosition = Math.max(1, Math.min(totalQueue, Math.floor(Math.random() * totalQueue) + 1));
      resolve({
        token,
        position: currentPosition,
        total: totalQueue,
        estimatedTime: currentPosition * 5 // 5 minutes per token
      });
    }, 1000);
  });
};

export default function LiveTracking() {
  const [token, setToken] = useState("");
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleTrack = async () => {
    if (!token) {
      setError("Please enter your token number");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const data = await fetchQueueStatus(token);
      setStatus(data);
    } catch (err) {
      setError("Failed to fetch status. Try again!");
    }
    setLoading(false);
  };

  // Optional: auto-refresh every 10 seconds
  useEffect(() => {
    if (!status) return;
    const interval = setInterval(async () => {
      const data = await fetchQueueStatus(token);
      setStatus(data);
    }, 10000); // 10 seconds
    return () => clearInterval(interval);
  }, [status, token]);

  return (
    <div className="max-w-md min-h-screen md:mb-10 mb-4 mx-auto mt-16 p-6 bg-white rounded-xl shadow-lg border border-gray-200">
      <h2 className="text-2xl font-bold text-center mb-4 text-blue-500">Track Your Queue Token</h2>

      <div className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="Enter your token number"
          value={token}
          onChange={(e) => setToken(e.target.value)}
          className="flex-1 border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400 text-black"
        />
        <button
          onClick={handleTrack}
          className="bg-green-500 text-gray-700 px-4 py-2 rounded hover:bg-green-600 transition-colors"
        >
          {loading ? "Tracking..." : "Track"}
        </button>
      </div>

      {error && <p className="text-red-500 mb-4">{error}</p>}

      {status && (
        <div className="bg-green-50  text-gray-700 p-4 rounded-lg border border-green-200">
          <p className="text-lg font-semibold">Token: {status.token}</p>
          <p className="mt-2">Your Position: <span className="font-bold">{status.position}</span> / {status.total}</p>
          <p className="mt-1">Estimated Waiting Time: <span className="font-bold">{status.estimatedTime} min</span></p>
          {status.position === 1 && <p className="mt-2 text-blue-600 font-semibold">It's your turn! Please proceed to the counter.</p>}
        </div>
      )}
    </div>
  );
}
