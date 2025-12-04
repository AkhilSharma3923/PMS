import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import TopNavbar from "./TopNavbar";

const Layout = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <TopNavbar />

      <div className="flex pt-16">
        <Sidebar />

        {/* Main Content with proper margin */}
        <main className="flex-1 md:ml-60 p-4 md:p-6 lg:p-8 overflow-y-auto min-h-[calc(100vh-4rem)]">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;