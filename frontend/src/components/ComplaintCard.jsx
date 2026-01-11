import React from "react";
import axiosInstance from "../api/axoisConfig";

export default function ComplaintCard({ complaint, currentUser, onSameProblem, onDelete, refreshComplaints }) {
  const isImageUrl = (url = "") =>
    /\.(png|jpe?g|gif|webp|bmp|svg)$/i.test(url);

  const statusClass =
    complaint.status === "Pending"
      ? "bg-yellow-100 text-yellow-800"
      : complaint.status === "In Progress"
      ? "bg-blue-100 text-blue-800"
      : "bg-green-100 text-green-800";

  // Check if current user has already voted
  const hasVoted = complaint.votedBy?.includes(currentUser?.id);

  // ✅ Admin: update complaint status
  const handleStatusChange = async (id, newStatus) => {
    try {
      await axiosInstance.put(`/complaints/${id}/status`, { status: newStatus });
      refreshComplaints?.(); // re-fetch complaints from parent
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Failed to update status");
    }
  };

  return (
    <div className="bg-white p-4 rounded-xl shadow-md mb-4">
      <div className="flex items-start justify-between gap-4">
        <h2 className="text-lg font-bold text-blue-900">{complaint.title}</h2>
        <span className={`px-2 py-1 rounded text-xs whitespace-nowrap ${statusClass}`}>
          {complaint.status}
        </span>
      </div>

      <p className="text-gray-700 mt-2">{complaint.description}</p>

      {complaint.file && (
        <div className="mt-3">
          <p className="text-sm text-gray-600 mb-1">Evidence:</p>
          {isImageUrl(complaint.file) ? (
            <img
              src={complaint.file}
              alt="Complaint evidence"
              className="max-h-64 object-cover rounded-lg border"
            />
          ) : (
            <a href={complaint.file} target="_blank" rel="noreferrer" className="text-blue-700 underline">
              View attachment
            </a>
          )}
        </div>
      )}

      <div className="flex justify-between items-center mt-4">
        <button
          onClick={() => onSameProblem && onSameProblem(complaint._id)}
          disabled={!onSameProblem || hasVoted}
          className={`bg-blue-900 text-white px-3 py-1 rounded ${!onSameProblem || hasVoted ? "opacity-50 cursor-not-allowed" : ""}`}
        >
          Same Problem🙋 ({complaint.votes ?? 0})
        </button>

        <div className="flex items-center gap-3">
          {/* Delete button */}
          <button
            onClick={() => onDelete && onDelete(complaint._id)}
            disabled={!onDelete}
            className={`text-red-500 ${!onDelete ? "opacity-50 cursor-not-allowed" : ""}`}
            title="Delete complaint"
          >
            🗑
          </button>

          {/* ✅ Admin-only dropdown */}
          
          {currentUser?.isAdmin && (
            <select
              value={complaint.status || "Pending"}
              onChange={(e) => handleStatusChange(complaint._id, e.target.value)}
              className="border p-1 rounded text-sm"
            >
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Resolved">Resolved</option>
            </select>
          )}
        </div>
      </div>
    </div>
  );
}
