
import { Link, NavLink, useNavigate } from "react-router-dom";
import { clearAccessToken } from "../services/authService";

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    clearAccessToken();
    navigate("/login", { replace: true });
  };

  const linkStyle = ({ isActive }) =>
    `text-sm font-medium transition-colors ${
      isActive
        ? "text-blue-600"
        : "text-gray-700 hover:text-blue-600"
    }`;

  return (
    <nav className="w-full bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-5">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link to="/dashboard">
            <h1 className="text-2xl font-bold text-blue-600">
              Bitmax
            </h1>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            <NavLink to="/dashboard" className={linkStyle}>
              Dashboard
            </NavLink>

            <NavLink to="/profile" className={linkStyle}>
              Profile
            </NavLink>

            <NavLink to="/settings" className={linkStyle}>
              Settings
            </NavLink>
          </div>

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            Logout
          </button>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;
