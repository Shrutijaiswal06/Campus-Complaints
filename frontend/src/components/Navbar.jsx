import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-blue-900 text-white shadow-md py-3 px-6 flex justify-between items-center">
      <h1 className="text-2xl font-extrabold">Campus Complaints</h1>

      <div className="space-x-4 text-lg">
        <NavLink
          to="/home"
          className={({ isActive }) =>
            isActive ? "underline font-semibold" : "hover:underline hover:font-semibold"
          }
        >
          Home
        </NavLink>

        <NavLink
          to="/submit"
          className={({ isActive }) =>
            isActive ? "underline font-semibold" : "hover:underline hover:font-semibold"
          }
        >
          Add Complaint
        </NavLink>

        <NavLink
          to="/feedbacks"
          className={({ isActive }) =>
            isActive ? "underline font-semibold" : "hover:underline hover:font-semibold"
          }
        >
          Feedbacks
        </NavLink>

        {/* <NavLink
          to="/Addfeedback"
          className={({ isActive }) =>
            isActive ? "underline font-semibold" : "hover:underline hover:font-semibold"
          }
        >
          Add Feedback
        </NavLink> */}

        {/* <NavLink
          to="/login"
          className={({ isActive }) =>
            isActive ? "underline font-semibold" : "hover:underline hover:font-semibold"
          }
        >
          Login
        </NavLink> */}

        <NavLink
          to="/register"
          className={({ isActive }) =>
            isActive ? "underline font-semibold" : "hover:underline hover:font-semibold"
          }
        >
          Register
        </NavLink>
      </div>
    </nav>
  );
}
