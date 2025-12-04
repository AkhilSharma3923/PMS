import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  FolderKanban,
  ListTodo,
  Users,
  Settings,
  ChevronDown,
  Plus,
  Building2,
  Check,
} from "lucide-react";

const Sidebar = () => {
  const [selectedWorkspace, setSelectedWorkspace] = useState(0);
  const [showWorkspaceDropdown, setShowWorkspaceDropdown] = useState(false);

  const navItems = [
    { 
      to: "/layout/dashboard", 
      icon: <LayoutDashboard className="h-5 w-5" />, 
      label: "Dashboard" 
    },
    { 
      to: "/layout/workspaces", 
      icon: <FolderKanban className="h-5 w-5" />, 
      label: "Workspaces" 
    },
    { 
      to: "/layout/my-tasks", 
      icon: <ListTodo className="h-5 w-5" />, 
      label: "My Tasks" 
    },
    { 
      to: "/layout/members", 
      icon: <Users className="h-5 w-5" />, 
      label: "Members" 
    },
    { 
      to: "/layout/settings", 
      icon: <Settings className="h-5 w-5" />, 
      label: "Settings" 
    },
  ];

  const workspaces = [
    {
      id: 1,
      name: "Website Redesign",
      role: "Owner",
      projects: 5,
      members: 8,
      color: "bg-blue-500",
      textColor: "text-blue-600",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-100",
    },
    {
      id: 2,
      name: "Mobile App",
      role: "Admin",
      projects: 3,
      members: 5,
      color: "bg-emerald-500",
      textColor: "text-emerald-600",
      bgColor: "bg-emerald-50",
      borderColor: "border-emerald-100",
    },
    {
      id: 3,
      name: "Marketing",
      role: "Member",
      projects: 7,
      members: 12,
      color: "bg-violet-500",
      textColor: "text-violet-600",
      bgColor: "bg-violet-50",
      borderColor: "border-violet-100",
    },
    {
      id: 4,
      name: "Development",
      role: "Owner",
      projects: 4,
      members: 6,
      color: "bg-amber-500",
      textColor: "text-amber-600",
      bgColor: "bg-amber-50",
      borderColor: "border-amber-100",
    },
  ];

  const currentWorkspace = workspaces[selectedWorkspace];

  const handleWorkspaceSelect = (index) => {
    setSelectedWorkspace(index);
    setShowWorkspaceDropdown(false);
  };

  return (
    <aside className="fixed left-0 top-16 h-[calc(100vh-4rem)] w-64 bg-white border-r border-gray-200 hidden md:block overflow-y-auto">
      <div className="p-5">
        {/* Workspace Selector */}
        <div className="mb-6">
          <div 
            className="relative"
            onMouseLeave={() => setShowWorkspaceDropdown(false)}
          >
            <button
              onClick={() => setShowWorkspaceDropdown(!showWorkspaceDropdown)}
              className="w-full p-3 bg-white border border-gray-300 rounded-lg hover:border-gray-400 transition-colors flex items-center justify-between group"
            >
              <div className="flex items-center space-x-3">
                <div className={`h-10 w-10 rounded-lg ${currentWorkspace.color} flex items-center justify-center text-white font-bold text-lg`}>
                  {currentWorkspace.name.charAt(0)}
                </div>
                <div className="text-left">
                  <p className="font-medium text-gray-900 text-sm">{currentWorkspace.name}</p>
                  <p className="text-xs text-gray-500">{currentWorkspace.role}</p>
                </div>
              </div>
              <ChevronDown className={`h-4 w-4 text-gray-400 transition-transform ${showWorkspaceDropdown ? 'rotate-180' : ''}`} />
            </button>

            {/* Workspace Dropdown */}
            {showWorkspaceDropdown && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-10 py-2">
                <div className="px-3 py-2 border-b border-gray-100">
                  <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Workspaces</p>
                </div>
                <div className="max-h-60 overflow-y-auto">
                  {workspaces.map((workspace, index) => (
                    <button
                      key={workspace.id}
                      onClick={() => handleWorkspaceSelect(index)}
                      className="w-full px-3 py-2.5 hover:bg-gray-50 flex items-center justify-between transition-colors"
                    >
                      <div className="flex items-center space-x-3">
                        <div className={`h-8 w-8 rounded-lg ${workspace.color} flex items-center justify-center text-white text-sm font-bold`}>
                          {workspace.name.charAt(0)}
                        </div>
                        <div className="text-left">
                          <p className="font-medium text-gray-900 text-sm">{workspace.name}</p>
                          <p className="text-xs text-gray-500">{workspace.role}</p>
                        </div>
                      </div>
                      {selectedWorkspace === index && (
                        <Check className="h-4 w-4 text-blue-600" />
                      )}
                    </button>
                  ))}
                </div>
                <div className="border-t border-gray-100 pt-2 px-3">
                  <button className="w-full px-3 py-2 text-sm text-blue-600 hover:bg-blue-50 rounded-lg flex items-center justify-center font-medium">
                    <Plus className="h-4 w-4 mr-2" />
                    Create New Workspace
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Workspace Stats */}
          <div className={`mt-4 p-4 rounded-lg border ${currentWorkspace.bgColor} ${currentWorkspace.borderColor}`}>
            <div className="grid grid-cols-2 gap-3">
              <div className="text-center">
                <div className="text-lg font-bold text-gray-900">{currentWorkspace.projects}</div>
                <div className="text-xs text-gray-600 mt-1">Projects</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-gray-900">{currentWorkspace.members}</div>
                <div className="text-xs text-gray-600 mt-1">Members</div>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="space-y-1 mb-8">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/layout/dashboard"}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                  isActive
                    ? "bg-blue-50 text-blue-700 font-medium"
                    : "text-gray-700 hover:bg-gray-100"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <div className={isActive ? "text-blue-600" : "text-gray-500"}>
                    {item.icon}
                  </div>
                  <span>{item.label}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Quick Stats */}
        <div className="mb-8">
          <h4 className="text-sm font-semibold text-gray-700 mb-3">Overview</h4>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1.5">
                <span className="text-gray-600">Active Tasks</span>
                <span className="font-medium">28</span>
              </div>
              <div className="h-1 bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full bg-blue-500 w-3/4"></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1.5">
                <span className="text-gray-600">Completed Today</span>
                <span className="font-medium">12</span>
              </div>
              <div className="h-1 bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 w-2/3"></div>
              </div>
            </div>
          </div>
        </div>

        {/* User Profile */}
        <div className="p-3 bg-gray-50 rounded-lg">
          <div className="flex items-center space-x-3">
            <div className="h-8 w-8 rounded-full bg-gradient-to-r from-gray-700 to-gray-900 flex items-center justify-center text-white font-bold text-sm">
              JD
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">John Doe</p>
              <p className="text-xs text-gray-500 truncate">Admin • {currentWorkspace.name}</p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;