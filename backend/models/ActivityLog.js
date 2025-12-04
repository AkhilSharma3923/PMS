import mongoose from "mongoose";

const activityLogSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },

    workspace: { type: mongoose.Schema.Types.ObjectId, ref: "Workspace", required: true },
    project: { type: mongoose.Schema.Types.ObjectId, ref: "Project" },
    task: { type: mongoose.Schema.Types.ObjectId, ref: "Task" },

    action: { type: String, required: true },       // e.g., TASK_UPDATED
    description: { type: String, required: true },  // readable log

    metadata: { type: Object },
  },
  { timestamps: true }
);

export default mongoose.model("ActivityLog", activityLogSchema);
