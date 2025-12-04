import Workspace from "../models/Workspace.js";
import Project from "../models/Project.js";
import Task from "../models/Task.js";

// CREATE WORKSPACE (only admin)
export const createWorkspace = async (req, res) => {
  try {
    const { name, description } = req.body;

    // Only admin can create workspace
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Only admin can create workspaces" });
    }

    if (!name) {
      return res.status(400).json({ message: "Workspace name is required" });
    }

    const workspace = await Workspace.create({
      name,
      description,
      owner: req.user._id,
      members: [
        {
          user: req.user._id,
          role: "admin",
        }
      ]
    });

    res.status(201).json({
      message: "Workspace created successfully",
      workspace,
    });

  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};


// GET WORKSPACES OF CURRENT USER
export const getWorkspaces = async (req, res) => {
  try {
    const workspaces = await Workspace.find({
      "members.user": req.user._id
    }).populate("owner", "name email");

    res.status(200).json({ workspaces });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};


// GET WORKSPACE DETAILS
export const getWorkspaceDetails = async (req, res) => {
  try {
    const { id } = req.params;

    const workspace = await Workspace.findById(id)
      .populate("owner", "name email")
      .populate("members.user", "name email role");

    if (!workspace) {
      return res.status(404).json({ message: "Workspace not found" });
    }

    // Check if user is member of this workspace
    const isMember = workspace.members.some(
      (m) => m.user._id.toString() === req.user._id.toString()
    );

    if (!isMember) {
      return res.status(403).json({ message: "Access denied" });
    }

    res.status(200).json({ workspace });

  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};



/**
 * Get all projects in a workspace
 */
export const getWorkspaceProjects = async (req, res) => {
  try {
    const { id } = req.params;

    const workspace = await Workspace.findById(id);
    if (!workspace) {
      return res.status(404).json({ message: "Workspace not found" });
    }

    // Check membership
    const isMember = workspace.members.some(
      (m) => m.user.toString() === req.user._id.toString()
    );
    if (!isMember) {
      return res.status(403).json({ message: "Access denied" });
    }

    const projects = await Project.find({ workspace: id })
      .populate("owner", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      projects
    });

  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};



/**
 * Workspace analytics/stats
 */
export const getWorkspaceStats = async (req, res) => {
  try {
    const { id } = req.params;

    const workspace = await Workspace.findById(id);
    if (!workspace) {
      return res.status(404).json({ message: "Workspace not found" });
    }

    const isMember = workspace.members.some(
      (m) => m.user.toString() === req.user._id.toString()
    );
    if (!isMember) {
      return res.status(403).json({ message: "Access denied" });
    }

    const projects = await Project.find({ workspace: id }).select("_id");

    const projectIds = projects.map((p) => p._id);

    const totalProjects = projectIds.length;
    const totalMembers = workspace.members.length;

    // Count tasks by status
    const totalTasks = await Task.countDocuments({ project: { $in: projectIds } });
    const tasksToDo = await Task.countDocuments({ project: { $in: projectIds }, status: "To Do" });
    const tasksInProgress = await Task.countDocuments({ project: { $in: projectIds }, status: "In Progress" });
    const tasksDone = await Task.countDocuments({ project: { $in: projectIds }, status: "Done" });

    res.status(200).json({
      success: true,
      stats: {
        totalProjects,
        totalTasks,
        totalMembers,
        tasks: {
          toDo: tasksToDo,
          inProgress: tasksInProgress,
          done: tasksDone
        }
      }
    });

  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};




/**
 * Update workspace (admin only)
 */
export const updateWorkspace = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description } = req.body;

    const workspace = await Workspace.findById(id);
    if (!workspace) {
      return res.status(404).json({ message: "Workspace not found" });
    }

    // Only owner (admin) can update workspace
    if (workspace.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Only owner can update workspace" });
    }

    if (name) workspace.name = name;
    if (description) workspace.description = description;

    await workspace.save();

    res.status(200).json({
      success: true,
      message: "Workspace updated successfully",
      workspace
    });

  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};



/**
 * Delete workspace (owner only)
 */
export const deleteWorkspace = async (req, res) => {
  try {
    const { id } = req.params;

    const workspace = await Workspace.findById(id);
    if (!workspace) {
      return res.status(404).json({ message: "Workspace not found" });
    }

    if (workspace.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Only owner can delete workspace" });
    }

    // Delete workspace → projects → tasks
    const projects = await Project.find({ workspace: id });
    const projectIds = projects.map((p) => p._id);

    await Task.deleteMany({ project: { $in: projectIds } });
    await Project.deleteMany({ workspace: id });
    await workspace.deleteOne();

    res.status(200).json({
      success: true,
      message: "Workspace and related data deleted successfully"
    });

  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
