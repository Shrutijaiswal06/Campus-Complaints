import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../api/axoisConfig";

export default function FeedbackList() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchFeedbacks = async () => {
      try {
        const res = await axiosInstance.get("/feedback");

        // ✅ Sort feedbacks by creation date (latest first)
        const sortedFeedbacks = res.data.sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
        );

        setFeedbacks(sortedFeedbacks);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch feedbacks");
      } finally {
        setLoading(false);
      }
    };

    fetchFeedbacks();
  }, []);

  if (loading)
    return (
      <p className="text-center mt-20 text-blue-900 text-lg font-semibold animate-pulse">
        Loading feedbacks...
      </p>
    );

  if (error)
    return (
      <p className="text-center mt-20 text-red-600 text-lg font-semibold">
        {error}
      </p>
    );

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white py-16 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header Section */}
        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-4xl font-extrabold text-blue-900 mb-2">
              User Feedbacks
            </h1>
            <p className="text-gray-500">
              See what users are saying about our platform
            </p>
          </div>

          <button
            onClick={() => navigate("/Addfeedback")}
            className="bg-blue-900 hover:bg-blue-800 text-white font-semibold px-6 py-2 rounded-xl shadow-md transition-all duration-300"
          >
            Add Feedback
          </button>
        </div>

        {/* Feedbacks Section */}
        {feedbacks.length === 0 ? (
          <p className="text-center text-gray-400 text-lg">No feedbacks yet.</p>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {feedbacks.map((fb) => (
              <div
                key={fb._id}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-shadow duration-300"
              >
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 rounded-full bg-blue-200 flex items-center justify-center text-blue-900 font-bold mr-3">
                    {fb.user?.name?.charAt(0) || "A"}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800">
                      {fb.user?.name || "Anonymous"}
                    </h3>
                    <p className="text-sm text-gray-400">
                      {fb.user?.email || ""}
                    </p>
                  </div>
                </div>
                <p className="text-gray-700 mb-4">{fb.message}</p>
                <p className="text-sm text-gray-400 text-right">
                  {new Date(fb.createdAt).toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
