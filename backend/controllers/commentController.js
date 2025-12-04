import Comment from "../models/Comment.js";
import Task from "../models/Task.js";
import Project from "../models/Project.js";
import Workspace from "../models/Workspace.js";

// -------------------------------------------------------------
// Validate Workspace & Project Access
// -------------------------------------------------------------
const validateAccess = async (taskId, userId) => {
  const task = await Task.findById(taskId);
  if (!task) throw new Error("Task not found");

  const project = await Project.findById(task.project);
  if (!project) throw new Error("Project not found");

  const workspace = await Workspace.findById(project.workspace);
  if (!workspace) throw new Error("Workspace not found");

  const isMember = workspace.members.some(
    (m) => m.user.toString() === userId.toString()
  );

  if (!isMember) {
    throw new Error("You are not a member of this workspace");
  }

  return { task, project, workspace };
};

// -------------------------------------------------------------
// Add Comment
// POST /api/v1/comments/:taskId
// -------------------------------------------------------------
export const addComment = async (req, res) => {
  try {
    const { taskId } = req.params;
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({
        success: false,
        message: "Comment message is required",
      });
    }

    const { task, project, workspace } = await validateAccess(
      taskId,
      req.user._id
    );

    const comment = await Comment.create({
      task: task._id,
      project: project._id,
      workspace: workspace._id,
      user: req.user._id,
      message,
    });

    return res.status(201).json({
      success: true,
      message: "Comment added successfully",
      comment,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// -------------------------------------------------------------
// Get Task Comments
// GET /api/v1/comments/:taskId
// -------------------------------------------------------------
export const getTaskComments = async (req, res) => {
  try {
    const { taskId } = req.params;

    await validateAccess(taskId, req.user._id);

    const comments = await Comment.find({ task: taskId })
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      comments,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// -------------------------------------------------------------
// Update Comment
// PATCH /api/v1/comments/:id
// -------------------------------------------------------------
export const updateComment = async (req, res) => {
  try {
    const { id } = req.params;
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({
        success: false,
        message: "Updated message is required",
      });
    }

    const comment = await Comment.findById(id);

    if (!comment) {
      return res.status(404).json({
        success: false,
        message: "Comment not found",
      });
    }

    if (comment.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "You can edit only your own comments",
      });
    }

    comment.message = message;
    await comment.save();

    return res.status(200).json({
      success: true,
      message: "Comment updated successfully",
      comment,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// -------------------------------------------------------------
// Delete Comment
// DELETE /api/v1/comments/:id
// -------------------------------------------------------------
export const deleteComment = async (req, res) => {
  try {
    const { id } = req.params;

    const comment = await Comment.findById(id);

    if (!comment) {
      return res.status(404).json({
        success: false,
        message: "Comment not found",
      });
    }

    if (comment.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "You can delete only your own comments",
      });
    }

    await comment.deleteOne();

    return res.status(200).json({
      success: true,
      message: "Comment deleted successfully",
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};
