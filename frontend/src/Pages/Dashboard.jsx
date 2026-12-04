
import { useState } from "react";
import { useNavigate, Navigate, NavLink } from "react-router-dom";

import Navbar from "../Components/Navbar";

import {
  clearAccessToken,
  isAuthenticated
} from "../services/authService";

import {
  LayoutDashboard,
  UserRound,
  Settings,
  ShieldCheck,
  LogOut,
  CheckCircle2,
  X,
  Menu,
  PanelLeftClose,
  PanelLeftOpen
} from "lucide-react";

const Dashboard = () => {
  const navigate = useNavigate();

  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [desktopSidebarOpen, setDesktopSidebarOpen] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const authenticated = isAuthenticated();

  // Logout
  const handleLogout = () => {
    clearAccessToken();
    navigate("/login", { replace: true });
  };

  // Open logout modal
  const handleLogoutClick = () => {
    setShowLogoutConfirm(true);
  };

  // Close logout modal
  const handleLogoutCancel = () => {
    setShowLogoutConfirm(false);
  };

  // Authentication protection
  if (!authenticated) {
    return <Navigate to="/login" replace />;
  }

  // Sidebar links
  const sidebarLinks = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: LayoutDashboard
    },
    {
      name: "My Profile",
      path: "/profile",
      icon: UserRound
    },
    {
      name: "Settings",
      path: "/settings",
      icon: Settings
    }
  ];

  // Active link styling
  const sidebarLinkStyle = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
      isActive
        ? "bg-blue-50 text-blue-600"
        : "text-gray-600 hover:bg-gray-100 hover:text-blue-600"
    }`;

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Existing Top Navbar - Unchanged */}
      <Navbar />

      <div className="flex min-h-[calc(100vh-64px)]">

        {/* Mobile Sidebar Toggle */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="fixed bottom-5 left-5 z-40 rounded-full bg-blue-600 p-3 text-white shadow-lg hover:bg-blue-700 transition md:hidden"
          aria-label="Toggle sidebar"
        >
          {sidebarOpen ? (
            <X size={22} />
          ) : (
            <Menu size={22} />
          )}
        </button>

        {/* Sidebar */}
        <aside
          className={`
            fixed left-0 top-16 bottom-0 z-30
            w-64 border-r border-gray-200 bg-white p-5
            transition-transform duration-300
            ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
            md:sticky md:top-16 md:bottom-auto md:h-[calc(100vh-64px)]
            md:translate-x-0
            ${desktopSidebarOpen ? "md:block" : "md:hidden"}
          `}
        >

          {/* Main Menu Heading */}
          <div className="mb-6 flex items-center justify-between">

            <h2 className="px-3 text-xs font-bold uppercase tracking-wider text-gray-400">
              Main Menu
            </h2>

            {/* Close Sidebar */}
            <button
              onClick={() => {
                setDesktopSidebarOpen(false);
                setSidebarOpen(false);
              }}
              className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-red-500 transition"
              title="Close Sidebar"
              aria-label="Close sidebar"
            >
              <PanelLeftClose size={20} />
            </button>

          </div>

          {/* Navigation Links */}
          <nav className="space-y-2">

            {sidebarLinks.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setSidebarOpen(false)}
                  className={sidebarLinkStyle}
                >
                  <Icon size={20} />
                  {item.name}
                </NavLink>
              );
            })}

          </nav>

          <div className="my-6 border-t border-gray-100" />

          {/* Account Section */}
          <h2 className="mb-4 px-3 text-xs font-bold uppercase tracking-wider text-gray-400">
            Account
          </h2>

          <div className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-gray-600">
            <ShieldCheck size={20} className="text-green-600" />
            Account Security
          </div>

          {/* Sidebar Logout */}
          <button
            onClick={handleLogoutClick}
            className="absolute bottom-6 left-5 right-5 flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-red-600 hover:bg-red-50 transition"
          >
            <LogOut size={20} />
            Logout
          </button>

        </aside>

        {/* Mobile Overlay */}
        {sidebarOpen && (
          <div
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 top-16 z-20 bg-black/30 md:hidden"
          />
        )}

        {/* Main Content */}
        <main className="min-w-0 flex-1 p-5 sm:p-8">

          {/* Open Sidebar Button */}
          {!desktopSidebarOpen && (
            <button
              onClick={() => setDesktopSidebarOpen(true)}
              className="mb-5 hidden items-center justify-center rounded-lg border border-gray-200 bg-white p-2.5 text-gray-600 shadow-sm hover:bg-blue-50 hover:text-blue-600 transition md:flex"
              title="Open Sidebar"
              aria-label="Open sidebar"
            >
              <PanelLeftOpen size={22} />
            </button>
          )}

          {/* Dashboard Heading */}
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-800 sm:text-3xl">
              Welcome to Bitmax!
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Manage your account and explore your dashboard.
            </p>
          </div>

          {/* Dashboard Cards */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">

            {/* Profile Card */}
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm hover:shadow-md transition">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                <UserRound size={25} />
              </div>

              <h2 className="text-lg font-semibold text-gray-800">
                My Profile
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                View and manage your personal information.
              </p>
            </div>

            {/* Settings Card */}
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm hover:shadow-md transition">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-purple-50 text-purple-600">
                <Settings size={25} />
              </div>

              <h2 className="text-lg font-semibold text-gray-800">
                Account Settings
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                Manage your account preferences.
              </p>
            </div>

            {/* Security Card */}
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm hover:shadow-md transition">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-green-50 text-green-600">
                <ShieldCheck size={25} />
              </div>

              <h2 className="text-lg font-semibold text-gray-800">
                Account Security
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                Your account session is active and secure.
              </p>
            </div>

          </div>

          {/* Account Verified Card */}
          <div className="mt-8 rounded-xl border border-green-100 bg-white p-6 shadow-sm">

            <div className="flex items-center gap-4">

              <div className="rounded-full bg-green-100 p-3">
                <CheckCircle2 size={28} className="text-green-600" />
              </div>

              <div>
                <h2 className="font-semibold text-gray-800">
                  Account Verified
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  You have successfully logged in to Bitmax.
                </p>
              </div>

            </div>
          </div>

        </main>
      </div>

      {/* Logout Confirmation Modal */}
      {showLogoutConfirm && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-gray-900/60 px-4 backdrop-blur-sm">

          <div className="w-full max-w-sm rounded-3xl bg-white p-7 text-center shadow-2xl">

            {/* Close Button */}
            <div className="mb-4 flex justify-end">
              <button
                onClick={handleLogoutCancel}
                className="rounded-full p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
                aria-label="Close confirmation"
              >
                <X size={20} />
              </button>
            </div>

            {/* Logout Icon */}
            <div className="mb-5 flex justify-center">
              <div className="rounded-full bg-red-100 p-4">
                <LogOut size={32} className="text-red-600" />
              </div>
            </div>

            <h2 className="mb-2 text-2xl font-bold text-gray-800">
              Are You Sure?
            </h2>

            <p className="mb-8 text-sm text-gray-500">
              Are you sure you want to logout from your account?
              You will need to login again.
            </p>

            {/* Modal Buttons */}
            <div className="flex flex-col gap-3 sm:flex-row">

              <button
                onClick={handleLogoutCancel}
                className="flex-1 rounded-xl bg-gray-100 p-3.5 font-semibold text-gray-700 hover:bg-gray-200 transition"
              >
                Cancel
              </button>

              <button
                onClick={handleLogout}
                className="flex-1 rounded-xl bg-red-600 p-3.5 font-semibold text-white hover:bg-red-700 transition"
              >
                Yes, Logout
              </button>

            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default Dashboard;
