import express from "express";
import {
  createProject,
  getProjects,
  getProjectDetails,
  updateProject,
  deleteProject,
  getProjectTasks,
  getProjectStats,
  addProjectMember,
  removeProjectMember,
} from "../controllers/projectController.js";

import { authMiddleware } from "../middlewares/authMiddleware.js";

const projectRouter = express.Router();

/**
 * BASE URL:
 * /api/v1/projects
 */

/* -----------------------------
        CREATE PROJECT
   POST /:workspaceId
------------------------------ */
projectRouter.post(
  "/:workspaceId",
  authMiddleware,
  createProject
);

/* -----------------------------
      GET PROJECTS OF USER
   GET /
------------------------------ */
projectRouter.get(
  "/",
  authMiddleware,
  getProjects
);

/* -----------------------------
       GET PROJECT DETAILS
   GET /details/:id
------------------------------ */
projectRouter.get(
  "/details/:id",
  authMiddleware,
  getProjectDetails
);

/* -----------------------------
         UPDATE PROJECT
   PUT /:id
------------------------------ */
projectRouter.put(
  "/:id",
  authMiddleware,
  updateProject
);

/* -----------------------------
         DELETE PROJECT
   DELETE /:id
------------------------------ */
projectRouter.delete(
  "/:id",
  authMiddleware,
  deleteProject
);

/* -----------------------------
      GET TASKS IN A PROJECT
   GET /:id/tasks
------------------------------ */
projectRouter.get(
  "/:id/tasks",
  authMiddleware,
  getProjectTasks
);

/* -----------------------------
        GET PROJECT STATS
   GET /:id/stats
------------------------------ */
projectRouter.get(
  "/:id/stats",
  authMiddleware,
  getProjectStats
);

/* -----------------------------
       ADD PROJECT MEMBER
   POST /:id/members
------------------------------ */
projectRouter.post(
  "/:id/members",
  authMiddleware,
  addProjectMember
);

/* -----------------------------
      REMOVE PROJECT MEMBER
   DELETE /:id/members
------------------------------ */
projectRouter.delete(
  "/:id/members",
  authMiddleware,
  removeProjectMember
);

export default projectRouter;
