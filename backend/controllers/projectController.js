import Project from "../models/Project.js";
import Workspace from "../models/Workspace.js";
import Task from "../models/Task.js";

// ================================
//  CREATE PROJECT
// ================================
export const createProject = async (req, res) => {
  try {
    const { workspaceId } = req.params;          // workspace ID from route params
    const { name, description, dueDate } = req.body;

    if (!name) {
      return res.status(400).json({ message: "Project name is required" });
    }

    // Check if workspace exists
    const workspaceDoc = await Workspace.findById(workspaceId);
    if (!workspaceDoc) {
      return res.status(404).json({ message: "Workspace not found" });
    }

    // Check if logged-in user is a member of this workspace
    const isMember = workspaceDoc.members.some(
      (m) => m.user.toString() === req.user._id.toString()
    );

    if (!isMember) {
      return res.status(403).json({ message: "You are not a member of this workspace" });
    }

    // Create project
    const project = await Project.create({
      name,
      description,
      workspace: workspaceId,
      owner: req.user._id,
      dueDate,
      members: [
        {
          user: req.user._id,
          role: "manager",
        },
      ],
    });

    res.status(201).json({
      message: "Project created successfully",
      project,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};



// ================================
//  GET PROJECTS OF USER
// ================================
export const getProjects = async (req, res) => {
  try {
    const projects = await Project.find({
      "members.user": req.user._id
    })
      .populate("workspace", "name")
      .populate("owner", "name email")
      .populate("members.user", "name email");

    res.status(200).json({ projects });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};


// ================================
//  GET PROJECT DETAILS
// ================================
export const getProjectDetails = async (req, res) => {
  try {
    const { id } = req.params;

    const project = await Project.findById(id)
      .populate("workspace", "name")
      .populate("owner", "name email")
      .populate("members.user", "name email");

    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    // check access
    const isMember = project.members.some(
      (m) => m.user._id.toString() === req.user._id.toString()
    );

    if (!isMember) {
      return res.status(403).json({ message: "You are not in this project" });
    }

    res.status(200).json({ project });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};


// ================================
//  UPDATE PROJECT
// ================================
export const updateProject = async (req, res) => {
  try {
    const { id } = req.params;

    let project = await Project.findById(id);
    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    // Only owner or manager can update
    const isAuthorized =
      project.owner.toString() === req.user._id.toString() ||
      project.members.some(
        (m) =>
          m.user.toString() === req.user._id.toString() &&
          m.role === "manager"
      );

    if (!isAuthorized) {
      return res.status(403).json({ message: "Not allowed to update this project" });
    }

    const allowedFields = ["name", "description", "status", "dueDate"];
    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        project[field] = req.body[field];
      }
    });

    await project.save();

    res.status(200).json({
      message: "Project updated successfully",
      project
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};


// ================================
//  DELETE PROJECT
// ================================
export const deleteProject = async (req, res) => {
  try {
    const { id } = req.params;

    const project = await Project.findById(id);
    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    // Only owner can delete
    if (project.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Only owner can delete project" });
    }

    await project.deleteOne();

    res.status(200).json({ message: "Project deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};



export const getProjectTasks = async (req, res) => {
  try {
    const { id } = req.params; // projectId

    const project = await Project.findById(id);
    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    // Check access
    const isMember = project.members.some(
      (m) => m.user.toString() === req.user._id.toString()
    );

    if (!isMember) {
      return res.status(403).json({ message: "You are not in this project" });
    }

    const tasks = await Task.find({ project: id })
      .populate("assignedTo", "name email")
      .populate("createdBy", "name email");

    res.status(200).json({ tasks });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};




export const getProjectStats = async (req, res) => {
  try {
    const { id } = req.params;

    const project = await Project.findById(id);
    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    const isMember = project.members.some(
      (m) => m.user.toString() === req.user._id.toString()
    );

    if (!isMember) {
      return res.status(403).json({ message: "You are not in this project" });
    }

    const totalTasks = await Task.countDocuments({ project: id });
    const completedTasks = await Task.countDocuments({
      project: id,
      status: "completed",
    });
    const pendingTasks = totalTasks - completedTasks;

    res.status(200).json({
      stats: {
        totalTasks,
        completedTasks,
        pendingTasks,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};


export const addProjectMember = async (req, res) => {
  try {
    const { id } = req.params; // projectId
    const { userId, role } = req.body;

    if (!userId) {
      return res.status(400).json({ message: "userId is required" });
    }

    const project = await Project.findById(id);
    if (!project) return res.status(404).json({ message: "Project not found" });

    // Only owner or manager can add members
    const isAuthorized =
      project.owner.toString() === req.user._id.toString() ||
      project.members.some(
        (m) =>
          m.user.toString() === req.user._id.toString() &&
          m.role === "manager"
      );

    if (!isAuthorized) {
      return res
        .status(403)
        .json({ message: "Not allowed to add member to this project" });
    }

    // Check if already exists
    const alreadyExists = project.members.some(
      (m) => m.user.toString() === userId
    );

    if (alreadyExists) {
      return res.status(400).json({ message: "User already in this project" });
    }

    project.members.push({
      user: userId,
      role: role || "member",
    });

    await project.save();

    res.status(200).json({
      message: "Member added successfully",
      project,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};



export const removeProjectMember = async (req, res) => {
  try {
    const { id } = req.params; // projectId
    const { userId } = req.body;

    if (!userId) {
      return res.status(400).json({ message: "userId is required" });
    }

    const project = await Project.findById(id);
    if (!project) return res.status(404).json({ message: "Project not found" });

    // Cannot remove the owner
    if (project.owner.toString() === userId) {
      return res
        .status(400)
        .json({ message: "Cannot remove the project owner" });
    }

    // Only owner or manager can remove members
    const isAuthorized =
      project.owner.toString() === req.user._id.toString() ||
      project.members.some(
        m =>
          m.user.toString() === req.user._id.toString() &&
          m.role === "manager"
      );

    if (!isAuthorized) {
      return res
        .status(403)
        .json({ message: "Not allowed to remove member from this project" });
    }

    // Check if member exists
    const exists = project.members.some(
      m => m.user.toString() === userId
    );

    if (!exists) {
      return res
        .status(404)
        .json({ message: "User is not a member of this project" });
    }

    project.members = project.members.filter(
      m => m.user.toString() !== userId
    );

    await project.save();

    res.status(200).json({
      message: "Member removed successfully",
      project,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};
