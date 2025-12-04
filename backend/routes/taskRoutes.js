import express from "express";
import { authMiddleware } from "../middlewares/authMiddleware.js";

import {
  createTask,
  getTaskDetails,
  updateTask,
  deleteTask,
  getUserTasks,
  updateTaskStatus,
  assignTask,
  getTasksByProject,
  updateTaskPriority,
  getCommentsByTaskId
} from "../controllers/taskController.js";

const router = express.Router();

// ----------------------------------------------------------
// CREATE TASK (Project-based)
// POST /api/v1/tasks/:projectId
// ----------------------------------------------------------
router.post("/:projectId", authMiddleware, createTask);

// ----------------------------------------------------------
// GET ALL TASKS OF A PROJECT
// GET /api/v1/tasks/project/:projectId
// ----------------------------------------------------------
router.get("/project/:projectId", authMiddleware, getTasksByProject);

// ----------------------------------------------------------
// GET TASK DETAILS
// GET /api/v1/tasks/:id
// ----------------------------------------------------------
router.get("/:id", authMiddleware, getTaskDetails);

// ----------------------------------------------------------
// UPDATE TASK (general info)
// PATCH /api/v1/tasks/:id
// ----------------------------------------------------------
router.patch("/:id", authMiddleware, updateTask);

// ----------------------------------------------------------
// DELETE TASK
// DELETE /api/v1/tasks/:id
// ----------------------------------------------------------
router.delete("/:id", authMiddleware, deleteTask);

// ----------------------------------------------------------
// UPDATE TASK STATUS
// PATCH /api/v1/tasks/:id/status
// ----------------------------------------------------------
router.patch("/:id/status", authMiddleware, updateTaskStatus);

// ----------------------------------------------------------
// UPDATE TASK PRIORITY
// PATCH /api/v1/tasks/:id/priority
// ----------------------------------------------------------
router.patch("/:id/priority", authMiddleware, updateTaskPriority);

// ----------------------------------------------------------
// ASSIGN USERS TO TASK
// PATCH /api/v1/tasks/:id/assign
// ----------------------------------------------------------
router.patch("/:id/assign", authMiddleware, assignTask);

// ----------------------------------------------------------
// GET ALL TASKS ASSIGNED TO LOGGED-IN USER
// GET /api/v1/tasks/user/my-tasks
// ----------------------------------------------------------
router.get("/user/my-tasks", authMiddleware, getUserTasks);

// ----------------------------------------------------------
// GET COMMENTS UNDER A TASK
// GET /api/v1/tasks/:id/comments
// ----------------------------------------------------------
router.get("/:id/comments", authMiddleware, getCommentsByTaskId);

export default router;
