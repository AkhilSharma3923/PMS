import React from "react";
import Navbar from "./components/Navbar";
import HomePage from "./components/HomePage";
import { Route, Routes } from "react-router-dom";
import Login from "./components/Login";
import Register from "./components/Register";
import Layout from "./Pages/Layout";
import Dashboard from "./Pages/Dashboard";
import Workspaces from "./Pages/Workspaces";
import WorkspaceDetails from "./Pages/WorkspaceDetails"; // Add this import
import ProjectDetails from "./Pages/ProjectDetails"; // Add this import
import MyTasks from "./Pages/MyTasks";
import Members from "./Pages/Members";
import Settings from "./Pages/Settings";

const App = () => {
  return (
    <div>
      <Navbar />

      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected Layout Routes */}
        <Route path="/layout" element={<Layout />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="workspaces" element={<Workspaces />} />
          {/* Add these new routes */}
          <Route path="workspace/:workspaceId" element={<WorkspaceDetails />} />
          <Route path="workspace/:workspaceId/project/:projectId" element={<ProjectDetails />} />
          <Route path="my-tasks" element={<MyTasks />} />
          <Route path="members" element={<Members />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </div>
  );
};

export default App;