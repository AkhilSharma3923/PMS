import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String },

    workspace: { type: mongoose.Schema.Types.ObjectId, ref: "Workspace", required: true },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },

    members: [
      {
        user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
        role: { type: String, enum: ["manager", "member"], default: "member" },
        joinedAt: { type: Date, default: Date.now }
      }
    ],
     status: {
      type: String,
      enum: ["Planning", "In Progress", "On Hold", "Completed", "Cancelled"],
      default: "Planning",
    },
progress: { type: Number, min: 0, max: 100, default: 0 },
 tasks: [{ type: Schema.Types.ObjectId, ref: "Task" }],
    dueDate: { type: Date },
     tags: [{ type: String }],
  },
  { timestamps: true }
);

export default mongoose.model("Project", projectSchema);
