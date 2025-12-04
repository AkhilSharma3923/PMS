import express from "express";
import {
  createWorkspace,
  getWorkspaces,
  getWorkspaceDetails,
  getWorkspaceProjects,
  getWorkspaceStats,
  updateWorkspace,
  deleteWorkspace,
} from "../controllers/workspaceController.js";

import { authMiddleware } from "../middlewares/authMiddleware.js";
import { roleMiddleware } from "../middlewares/roleMiddleware.js";

const workspaceRouter = express.Router();

// CREATE WORKSPACE (Admin only)
workspaceRouter.post(
  "/",
  authMiddleware,
  roleMiddleware("admin"),
  createWorkspace
);

// GET WORKSPACES OF CURRENT USER
workspaceRouter.get(
  "/",
  authMiddleware,
  getWorkspaces
);

// GET WORKSPACE DETAILS
workspaceRouter.get(
  "/:id",
  authMiddleware,
  getWorkspaceDetails
);

// GET ALL PROJECTS UNDER A WORKSPACE
workspaceRouter.get(
  "/:id/projects",
  authMiddleware,
  getWorkspaceProjects
);

// GET WORKSPACE ANALYTICS / STATS
workspaceRouter.get(
  "/:id/stats",
  authMiddleware,
  getWorkspaceStats
);

// UPDATE WORKSPACE
workspaceRouter.patch(
  "/:id",
  authMiddleware,
  updateWorkspace
);

// DELETE WORKSPACE
workspaceRouter.delete(
  "/:id",
  authMiddleware,
  deleteWorkspace
);

export default workspaceRouter;
