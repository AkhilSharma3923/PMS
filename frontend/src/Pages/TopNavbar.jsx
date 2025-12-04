import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, User, LogOut, Trello, Menu, X } from "lucide-react";

export default function TopNavbar() {
  const [workspaceOpen, setWorkspaceOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (workspaceOpen || profileOpen) {
        const workspaceDropdown = document.getElementById('workspace-dropdown');
        const profileDropdown = document.getElementById('profile-dropdown');
        
        if (workspaceDropdown && !workspaceDropdown.contains(event.target)) {
          setWorkspaceOpen(false);
        }
        if (profileDropdown && !profileDropdown.contains(event.target)) {
          setProfileOpen(false);
        }
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [workspaceOpen, profileOpen]);

  // Handle logout
  const handleLogout = () => {
    console.log("Logout clicked");
    // Add your logout logic here
  };

  return (
    <nav className="w-full bg-white border-b border-gray-200 fixed top-0 left-0 right-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo Section - Exactly as you provided */}
          <div className="flex items-center">
            <Link
              to="/"
              className="flex items-center space-x-3 cursor-pointer"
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
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            
          

            {/* Profile Dropdown */}
            <div className="relative" id="profile-dropdown">
              <button
                onClick={() => {
                  setProfileOpen(!profileOpen);
                  setWorkspaceOpen(false);
                }}
                className="flex items-center space-x-3 p-1.5 rounded-lg hover:bg-gray-100 transition-colors duration-200"
              >
                <div className="h-9 w-9 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-sm">
                  JD
                </div>
                <div className="text-left hidden lg:block">
                  <p className="text-sm font-medium text-gray-900">John Doe</p>
                  <p className="text-xs text-gray-500">Admin</p>
                </div>
                <ChevronDown className={`hidden lg:block h-4 w-4 text-gray-500 transition-transform duration-200 ${profileOpen ? 'rotate-180' : ''}`} />
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-gray-200 py-2 animate-fadeIn">
                  <div className="px-4 py-3 border-b border-gray-100">
                    <p className="font-medium text-gray-900">John Doe</p>
                    <p className="text-sm text-gray-500">john.doe@example.com</p>
                  </div>
                  <div className="py-2">
                    <Link
                      to="/profile"
                      className="flex items-center space-x-3 px-4 py-2.5 hover:bg-gray-50 transition-colors"
                      onClick={() => setProfileOpen(false)}
                    >
                      <User className="h-4 w-4 text-gray-500" />
                      <span className="text-sm">Profile</span>
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="flex items-center space-x-3 px-4 py-2.5 hover:bg-gray-50 w-full text-left text-red-600 transition-colors"
                    >
                      <LogOut className="h-4 w-4" />
                      <span className="text-sm">Logout</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-3">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white animate-slideDown">
          <div className="px-4 py-3 space-y-3">
            {/* Mobile Workspace Info */}
            <div className="p-3 bg-gray-50 rounded-lg">
              <p className="font-semibold text-gray-900">Test Workspace</p>
              <p className="text-xs text-gray-500 mt-1">Owner • 5 projects • 8 members</p>
            </div>

            {/* Mobile Profile Info */}
            <div className="p-3 border border-gray-100 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="h-10 w-10 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold">
                  JD
                </div>
                <div>
                  <p className="font-medium text-gray-900">John Doe</p>
                  <p className="text-xs text-gray-500">Admin</p>
                </div>
              </div>
            </div>

            {/* Mobile Actions */}
            <div className="space-y-2 pt-2">
              <Link
                to="/profile"
                className="block px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                Profile
              </Link>
              <button
                onClick={() => {
                  handleLogout();
                  setMobileMenuOpen(false);
                }}
                className="block w-full text-left px-4 py-3 text-red-600 hover:bg-gray-50 rounded-lg font-medium"
              >
                Logout
              </button>
            </div>

            {/* Mobile Workspace Switch */}
            <div className="pt-4 border-t border-gray-200">
              <p className="text-xs text-gray-500 px-1 mb-2">Switch Workspace</p>
              <button className="w-full text-left px-4 py-3 hover:bg-gray-50 rounded-lg font-medium">
                Test Workspace
              </button>
              <button className="w-full text-left px-4 py-3 hover:bg-gray-50 rounded-lg font-medium">
                New Workspace
              </button>
              <button className="w-full text-left px-4 py-3 text-blue-600 hover:bg-blue-50 rounded-lg font-medium mt-2">
                + Create Workspace
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Animation styles */}
      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }
        .animate-slideDown {
          animation: slideDown 0.2s ease-out;
        }
      `}</style>
    </nav>
  );
}