import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom"; // ✅ for navigation
import axiosInstance from "../api/axoisConfig";

export default function Login() {
  const { register, handleSubmit, reset } = useForm();
  const navigate = useNavigate(); // ✅ initialize navigate

  const onSubmit = async (data) => {
    try {
      const res = await axiosInstance.post("/auth/login", data, { withCredentials: true });
      if (res.status === 200) {
        console.log("Login success:", res.data);
        alert("Login successful!");
        navigate("/home"); // ✅ navigate to home after login
      }
    } catch (err) {
      console.error("Login failed:", err.response?.data || err);
      alert(err.response?.data?.message || "Invalid email or password.");
    }
    reset();
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex items-center justify-center py-16 px-4">
      <div className="bg-white rounded-2xl shadow-lg p-8 max-w-md w-full hover:shadow-2xl transition-shadow duration-300">
        <h2 className="text-3xl font-extrabold text-blue-900 mb-6 text-center">Login</h2>

        {/* Email */}
        <label className="block mb-2 font-semibold text-gray-700">Email</label>
        <input 
          type="email"
          {...register("email", { required: true })} 
          className="w-full border border-gray-300 rounded-xl p-3 mb-4 focus:ring-2 focus:ring-blue-300 focus:outline-none"
          placeholder="Enter your email"
        />

        {/* Password */}
        <label className="block mb-2 font-semibold text-gray-700">Password</label>
        <input 
          type="password"
          {...register("password", { required: true })} 
          className="w-full border border-gray-300 rounded-xl p-3 mb-6 focus:ring-2 focus:ring-blue-300 focus:outline-none"
          placeholder="Enter your password"
        />

        {/* Login Button */}
        <button 
          type="submit" 
          onClick={handleSubmit(onSubmit)}
          className="w-full bg-blue-900 text-white font-semibold py-3 rounded-xl hover:bg-blue-800 transition-colors duration-300"
        >
          Login
        </button>

        {/* Register Button */}
        <button
          onClick={() => navigate("/register")}
          className="mt-4 w-full bg-gray-300 text-gray-800 font-semibold py-2 rounded-xl hover:bg-gray-400 transition-all duration-300"
        >
          Don't have an account? Register
        </button>
      </div>
    </div>
  );
}
