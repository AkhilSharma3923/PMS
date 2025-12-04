import express from "express";
import {
  addComment,
  getTaskComments,
  updateComment,
  deleteComment,
} from "../controllers/commentController.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";

const router = express.Router();

// ---------------------------------------------
// Comment Routes
// ---------------------------------------------

// Add a comment to a task
router.post("/:taskId", authMiddleware, addComment);

// Get all comments of a task
router.get("/:taskId", authMiddleware, getTaskComments);

// Update a comment
router.patch("/:id", authMiddleware, updateComment);

// Delete a comment
router.delete("/:id", authMiddleware, deleteComment);

export default router;
