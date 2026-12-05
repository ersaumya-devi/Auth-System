
import { Link, NavLink, useNavigate } from "react-router-dom";
import { clearAccessToken } from "../services/authService";
import { ShieldCheck } from "lucide-react";

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    clearAccessToken();
    navigate("/login", { replace: true });
  };

  const linkStyle = ({ isActive }) =>
    `rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 ${
      isActive
        ? "bg-primary/10 text-primary"
        : "text-text-secondary hover:bg-secondary/60 hover:text-primary"
    }`;

  return (
    <nav className="sticky top-0 z-40 w-full border-b border-secondary/70 bg-surface/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">

        {/* Logo */}
        <Link
          to="/dashboard"
          className="flex items-center gap-2.5 transition-opacity hover:opacity-80"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-linear-to-br from-primary to-primary-deep text-white shadow-md shadow-primary/30">
            <ShieldCheck size={20} />
          </span>

          <span className="font-display text-xl font-bold tracking-tight text-text">
            Bitmax
          </span>
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-2">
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
          className="rounded-xl border border-error/20 bg-error/10 px-4 py-2.5 text-sm font-semibold text-error transition-all duration-200 hover:bg-error/20 hover:shadow-sm"
        >
          Logout
        </button>

      </div>
    </nav>
  );
};

export default Navbar;
