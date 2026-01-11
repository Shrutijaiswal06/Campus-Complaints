import { NavLink } from "react-router-dom";

export default function PageNotFound() {
  return (
    <div className="flex flex-col items-center justify-center h-[80vh] text-center">
      <h1 className="text-5xl font-bold text-blue-900">404</h1>
      <p className="text-gray-600 mt-2">Oops! Page not found.</p>
      <NavLink 
        to="/home" 
        className="mt-4 bg-blue-900 text-white px-4 py-2 rounded"
      >
        Back to Home
      </NavLink>
    </div>
  );
}
