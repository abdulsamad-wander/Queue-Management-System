import React, { useState, useEffect } from "react";

// Mock API for booking token
const bookNewToken = (name, branch) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const token = Math.floor(Math.random() * 1000) + 1; // Random token
      resolve({ token });
    }, 1000);
  });
};

// Mock API for tracking token
const fetchQueueStatus = (token) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const totalQueue = 20;
      const currentPosition = Math.max(1, Math.min(totalQueue, Math.floor(Math.random() * totalQueue) + 1));
      resolve({
        token,
        position: currentPosition,
        total: totalQueue,
        estimatedTime: currentPosition * 5, // 5 min per token
      });
    }, 1000);
  });
};

export default function QueueSystem() {
  const [name, setName] = useState("");
  const [branch, setBranch] = useState("");
  const [token, setToken] = useState(null);
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Book a new token
  const handleBookToken = async () => {
    if (!name || !branch) {
      setError("Please enter your name and select a branch");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const data = await bookNewToken(name, branch);
      setToken(data.token);
      setStatus(null);
    } catch {
      setError("Failed to book token. Try again!");
    }
    setLoading(false);
  };

  // Track token
  const handleTrackToken = async () => {
    if (!token) return;
    setLoading(true);
    try {
      const data = await fetchQueueStatus(token);
      setStatus(data);
    } catch {
      setError("Failed to fetch token status.");
    }
    setLoading(false);
  };

  // Auto-refresh token status every 10 seconds
  useEffect(() => {
    if (!status) return;
    const interval = setInterval(handleTrackToken, 10000);
    return () => clearInterval(interval);
  }, [status, token]);

  return (
    <div className="max-w-lg mx-auto mt-16 p-6 bg-gray-200 text-gray-800 md:mb-10 mb-4 rounded-xl shadow-lg border border-gray-200">
      <h2 className="text-2xl font-bold text-center mb-6">Smart-Q NADRA Queue</h2>

      {/* Book Token Section */}
      <div className="mb-6">
        <h3 className="font-semibold mb-2">Book a New Token</h3>
        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border border-gray-300 rounded px-3 py-2 mb-2 focus:outline-none focus:ring-2 focus:ring-green-400"
        />
        <input
          type="text"
          placeholder="Branch"
          value={branch}
          onChange={(e) => setBranch(e.target.value)}
          className="w-full border border-gray-300 rounded px-3 py-2 mb-2 focus:outline-none focus:ring-2 focus:ring-green-400"
        />
        <button
          onClick={handleBookToken}
          className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600 transition-colors"
        >
          {loading ? "Booking..." : "Book Token"}
        </button>
      </div>

      {/* Track Token Section */}
      {token && (
        <div className="mb-6">
          <h3 className="font-semibold mb-2">Track Your Token</h3>
          <p className="mb-2">Your token number: <strong>{token}</strong></p>
          <button
            onClick={handleTrackToken}
            className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition-colors mb-2"
          >
            {loading ? "Checking..." : "Track Token"}
          </button>

          {status && (
            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <p>Position: <strong>{status.position}</strong> / {status.total}</p>
              <p>Estimated Waiting Time: <strong>{status.estimatedTime} min</strong></p>
              {status.position === 1 && <p className="text-green-600 font-semibold">It's your turn! Please proceed to the counter.</p>}
            </div>
          )}
        </div>
      )}

      {error && <p className="text-red-500">{error}</p>}
    </div>
  );
}
