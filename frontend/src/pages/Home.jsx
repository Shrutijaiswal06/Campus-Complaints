import { useEffect, useState } from "react";
import axiosInstance from "../api/axoisConfig"; 
import ComplaintCard from "../components/ComplaintCard";

export default function Home() {
  const [complaints, setComplaints] = useState([]);
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetchUser();
    fetchComplaints();
  }, []);

  const fetchUser = async () => {
    try {
      const res = await axiosInstance.get("/auth/me");
      setUser(res.data.user);
    } catch (err) {
      console.error("User fetch failed:", err);
    }
  };

  const fetchComplaints = async () => {
    try {
      const res = await axiosInstance.get("/complaints");
      // ✅ Sort complaints so newest appear first
      const sorted = res.data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      setComplaints(sorted);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSameProblem = async (id) => {
    try {
      await axiosInstance.put(`/complaints/${id}/same-problem`);
      fetchComplaints();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Failed to vote");
    }
  };

  const handleDelete = async (id) => {
    try {
      await axiosInstance.delete(`/complaints/${id}`);
      fetchComplaints();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white py-6 px-1">
      <h1 className="text-3xl font-extrabold text-blue-900 mb-5 text-center">
        Complaints
      </h1>

      {complaints.length === 0 ? (
        <p className="text-center text-gray-500 text-lg">No complaints yet.</p>
      ) : (
        <div className="max-w-7xl mx-auto space-y-3 px-1">
          {complaints.map((c) => (
            <ComplaintCard
              key={c._id}
              complaint={c}
              currentUser={user}
              onSameProblem={handleSameProblem}
              onDelete={handleDelete}
              refreshComplaints={fetchComplaints}
            />
          ))}
        </div>
      )}
    </div>
  );
}
