import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, LayoutDashboard, Briefcase, Trello } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full bg-white shadow-sm fixed top-0 left-0 z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          {/* Logo Section */}
          <Link
            to="/"
            className="flex items-center space-x-3 cursor-pointer"
            onClick={() => setOpen(false)}
          >
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl blur opacity-30 group-hover:opacity-40 transition duration-300"></div>
              <div className="relative bg-gradient-to-br from-blue-600 to-indigo-700 p-2.5 rounded-xl shadow-md">
                <Trello className="h-6 w-6 text-white" />
              </div>
            </div>

            <div className="flex flex-col">
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-700 bg-clip-text text-transparent">
                FlowBoard
              </span>
              <span className="text-xs text-gray-500 font-medium tracking-wider">
                PROJECT MANAGEMENT
              </span>
            </div>

            <div className="hidden md:block h-6 w-px bg-gray-200 ml-4"></div>

            <span className="hidden lg:block text-sm text-gray-500 font-medium ml-4">
              Streamline • Collaborate • Deliver
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            <Link
              to="/login"
              className="px-5 py-2.5 text-sm font-semibold text-gray-700 hover:text-blue-600 transition-colors duration-200 border border-transparent hover:border-gray-200 rounded-lg"
            >
              Sign In
            </Link>

            <Link
              to="/register"
              className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 shadow-md hover:shadow-lg"
            >
              Start Free
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-50 focus:outline-none"
          >
            {open ? <X size={24} className="text-gray-700" /> : <Menu size={24} className="text-gray-700" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white shadow-lg border-t border-gray-100 animate-slideDown">
          <div className="px-5 py-4 space-y-3">
            <div className="px-4 py-2 mb-2 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-100">
              <p className="text-sm font-medium text-gray-700">Join FlowBoard today</p>
              <p className="text-xs text-gray-500 mt-1">Manage projects effortlessly</p>
            </div>

            <Link
              to="/login"
              className="flex items-center justify-between px-4 py-3 text-gray-700 font-semibold hover:text-blue-600 transition-colors hover:bg-gray-50 rounded-lg group"
              onClick={() => setOpen(false)}
            >
              <span>Sign In</span>
              <LayoutDashboard className="h-4 w-4 text-gray-400 group-hover:text-blue-500" />
            </Link>

            <Link
              to="/register"
              className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all rounded-lg shadow-sm group"
              onClick={() => setOpen(false)}
            >
              <span>Create Account</span>
              <Briefcase className="h-4 w-4 text-white/90" />
            </Link>
          </div>
        </div>
      )}

      {/* Custom animation */}
      <style>
        {`
          @keyframes slideDown {
            from { opacity: 0; transform: translateY(-10px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-slideDown {
            animation: slideDown 0.25s ease-out;
          }
        `}
      </style>
    </nav>
  );
}
