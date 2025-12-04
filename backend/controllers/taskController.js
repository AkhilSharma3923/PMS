import Task from "../models/Task.js";
import Project from "../models/Project.js";
import Workspace from "../models/Workspace.js";

// Validate workspace & project relationship
const validateWorkspaceProject = async (workspaceId, projectId) => {
  const workspace = await Workspace.findById(workspaceId);
  if (!workspace) throw new Error("Workspace not found");

  const project = await Project.findOne({
    _id: projectId,
    workspace: workspaceId,
  });

  if (!project) throw new Error("Project does not belong to this workspace");
};

// ----------------------------------------------------------------------
// Create Task
// ----------------------------------------------------------------------
export const createTask = async (req, res) => {
  try {
    const { projectId } = req.params;
    const {
      title,
      description,
      status,
      priority,
      dueDate,
      assignees,
      estimateHours,
      startDate
    } = req.body;

    if (!title) {
      return res.status(400).json({ success: false, message: "Task title is required" });
    }

    // Find project
    const project = await Project.findById(projectId);
    if (!project) {
      return res.status(404).json({ success: false, message: "Project not found" });
    }

    const workspace = await Workspace.findById(project.workspace);
    if (!workspace) {
      return res.status(404).json({ success: false, message: "Workspace not found" });
    }

    // Check membership
    const isMember = workspace.members.some(
      (m) => m.user.toString() === req.user._id.toString()
    );

    if (!isMember) {
      return res.status(403).json({
        success: false,
        message: "You are not a member of this workspace"
      });
    }

    // Validate assignees (must be ObjectIds)
    const validAssignees =
      Array.isArray(assignees) && assignees.length > 0
        ? assignees.map((id) => id.toString())
        : [];

    // Create task
    const task = await Task.create({
      title,
      description,
      status: status || "To Do",
      priority: priority || "Medium",
      dueDate,
      estimateHours,
      startDate,
      workspace: project.workspace,
      project: projectId,
      createdBy: req.user._id,
      assignedTo: validAssignees
    });

    return res.status(201).json({
      success: true,
      message: "Task created successfully",
      task
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: err.message
    });
  }
};



// ----------------------------------------------------------------------
// Get Task Details
// ----------------------------------------------------------------------
export const getTaskDetails = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id)
      .populate("createdBy", "name email")
      .populate("assignedTo", "name email")
      .populate("workspace", "name")
      .populate("project", "name");

    if (!task) {
      return res.status(404).json({ success: false, message: "Task not found" });
    }

    return res.status(200).json({ success: true, task });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// ----------------------------------------------------------------------
// Update Task
// ----------------------------------------------------------------------
export const updateTask = async (req, res) => {
  try {
    const allowedUpdates = [
      "title",
      "description",
      "priority",
      "estimateHours",
      "timeSpent",
      "startDate",
      "dueDate"
    ];

    const updates = Object.keys(req.body);
    const isValid = updates.every((field) => allowedUpdates.includes(field));

    if (!isValid) {
      return res.status(400).json({ success: false, message: "Invalid updates" });
    }

    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true }
    );

    if (!task) return res.status(404).json({ success: false, message: "Task not found" });

    return res.status(200).json({ success: true, task });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// ----------------------------------------------------------------------
// Delete Task
// ----------------------------------------------------------------------
export const deleteTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);

    if (!task) {
      return res.status(404).json({ success: false, message: "Task not found" });
    }

    return res.status(200).json({ success: true, message: "Task deleted successfully" });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// ----------------------------------------------------------------------
// Get User Assigned Tasks
// ----------------------------------------------------------------------
export const getUserTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ assignedTo: req.user._id })
      .populate("project", "name")
      .populate("workspace", "name");

    return res.status(200).json({ success: true, tasks });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// ----------------------------------------------------------------------
// Update Task Status
// ----------------------------------------------------------------------
export const updateTaskStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({ success: false, message: "Status is required" });
    }

    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!task) return res.status(404).json({ success: false, message: "Task not found" });

    return res.status(200).json({ success: true, task });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// ----------------------------------------------------------------------
// Assign Task to Users
// ----------------------------------------------------------------------
export const assignTask = async (req, res) => {
  try {
    const { users } = req.body;

    if (!users || !Array.isArray(users)) {
      return res.status(400).json({ success: false, message: "Invalid users array" });
    }

    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { $addToSet: { assignedTo: { $each: users } } },
      { new: true }
    );

    if (!task) return res.status(404).json({ success: false, message: "Task not found" });

    return res.status(200).json({ success: true, task });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// ----------------------------------------------------------------------
// Get Tasks by Project ID
// ----------------------------------------------------------------------
export const getTasksByProject = async (req, res) => {
  try {
    const projectId = req.params.projectId;

    const tasks = await Task.find({ project: projectId })
      .populate("assignedTo", "name email")
      .populate("createdBy", "name email");

    return res.status(200).json({ success: true, tasks });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};




export const updateTaskPriority = async (req, res) => {
  try {
    const { priority } = req.body;

    if (!priority || !["Low", "Medium", "High"].includes(priority)) {
      return res.status(400).json({
        success: false,
        message: "Invalid priority value",
      });
    }

    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { priority },
      { new: true }
    );

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    return res.status(200).json({
      success: true,
      task,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};



export const getCommentsByTaskId = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id).populate({
      path: "comments",
      populate: { path: "author", select: "name email" }
    });

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    return res.status(200).json({
      success: true,
      comments: task.comments,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};




export const unassignTask = async (req, res) => {
  try {
    const { id, userId } = req.params;

    const task = await Task.findByIdAndUpdate(
      id,
      { $pull: { assignedTo: userId } },
      { new: true }
    );

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "User unassigned successfully",
      task,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};
