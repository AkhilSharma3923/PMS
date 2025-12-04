import mongoose from "mongoose";

const invitationSchema = new mongoose.Schema(
  {
    email: { type: String, required: true },

    workspace: { type: mongoose.Schema.Types.ObjectId, ref: "Workspace", required: true },
    project: { type: mongoose.Schema.Types.ObjectId, ref: "Project" }, // optional

    invitedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },

    token: { type: String, required: true },
    status: { type: String, enum: ["Pending", "Accepted", "Rejected"], default: "Pending" },

    expiresAt: { type: Date, required: true },
  },
  { timestamps: true }
);

export default mongoose.model("Invitation", invitationSchema);
