import { useForm } from "react-hook-form";
import axiosInstance from "../api/axoisConfig";

export default function SubmitComplaint() {
  const { register, handleSubmit, reset } = useForm();

  const onSubmit = async (data) => {
    try {
      const formData = new FormData();
      formData.append("title", data.title);
      formData.append("description", data.description);

      if (data.evidence && data.evidence[0]) {
        formData.append("file", data.evidence[0]);
      }

      const res = await axiosInstance.post("/complaints", formData, {
        headers: { "Content-Type": "multipart/form-data" },
        withCredentials: true,
      });

      console.log("Complaint created:", res.data);
      alert("Complaint submitted successfully!");
      reset();
    } catch (err) {
      console.error("Error submitting complaint:", err);
      alert("Failed to submit complaint. Try again.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex items-center justify-center py-16 px-4">
      <div className="bg-white rounded-2xl shadow-lg p-8 max-w-md w-full hover:shadow-2xl transition-shadow duration-300">
        <h2 className="text-3xl font-extrabold text-blue-900 mb-6 text-center">
          Submit Complaint
        </h2>

        {/* Title */}
        <label className="block mb-2 font-semibold text-gray-700">Title</label>
        <input
          {...register("title", { required: true })}
          className="w-full border border-gray-300 rounded-xl p-3 mb-4 focus:ring-2 focus:ring-blue-300 focus:outline-none"
          placeholder="Enter complaint title"
        />

        {/* Description */}
        <label className="block mb-2 font-semibold text-gray-700">Description</label>
        <textarea
          {...register("description", { required: true })}
          className="w-full border border-gray-300 rounded-xl p-3 mb-4 focus:ring-2 focus:ring-blue-300 focus:outline-none"
          placeholder="Enter complaint details"
          rows="4"
        />

        {/* File Upload */}
        <label className="block mb-2 font-semibold text-gray-700">Evidence (optional)</label>
        <input
          type="file"
          {...register("evidence")}
          className="w-full border border-gray-300 rounded-xl p-3 mb-6 focus:outline-none"
        />

        <button
          type="submit"
          onClick={handleSubmit(onSubmit)}
          className="w-full bg-blue-900 text-white font-semibold py-3 rounded-xl hover:bg-blue-800 transition-colors duration-300"
        >
          Submit
        </button>
      </div>
    </div>
  );
}
