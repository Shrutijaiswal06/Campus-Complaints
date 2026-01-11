import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../api/axoisConfig";

export default function Feedback() {
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate(); // ✅ for navigation

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axiosInstance.post("/feedback", { message });
      setSuccess("Feedback submitted successfully!");
      setMessage("");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Failed to submit feedback");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex items-center justify-center py-16 px-4">
      <div className="bg-white rounded-2xl shadow-lg p-8 max-w-md w-full hover:shadow-2xl transition-shadow duration-300">
        <h2 className="text-3xl font-extrabold text-blue-900 mb-6 text-center">
          Submit Feedback
        </h2>

        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Write your feedback..."
          rows="6"
          className="w-full border border-gray-300 rounded-xl p-4 mb-4 focus:ring-2 focus:ring-blue-300 focus:outline-none"
        />

        <button
          type="submit"
          onClick={handleSubmit}
          className="w-full bg-blue-900 text-white font-semibold py-3 rounded-xl hover:bg-blue-800 transition-colors duration-300"
        >
          Submit
        </button>

        {success && (
          <p className="text-green-600 mt-4 text-center font-medium">{success}</p>
        )}

        {/* ✅ Back Button */}
        <button
          onClick={() => navigate("/feedbacks")}
          className="mt-6 w-full bg-gray-300 text-gray-800 font-semibold py-2 rounded-xl hover:bg-gray-400 transition-all duration-300"
        >
          ← Back to Feedbacks
        </button>
      </div>
    </div>
  );
}
