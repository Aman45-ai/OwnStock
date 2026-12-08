
import mongoose from "mongoose";

const adminSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    department: {
      type: String,
      default: "Platform Operations",
      trim: true,
    },

    permissions: {
      type: [String],
      default: [
        "manageUsers",
        "manageProducts",
        "manageSales",
        "viewAnalytics",
        "manageActivities",
      ],
    },

    isSuperAdmin: {
      type: Boolean,
      default: false,
    },

    status: {
      type: String,
      enum: ["active", "suspended"],
      default: "active",
    },
  },
  {
    timestamps: true,
  }
);

const Admin = mongoose.model("Admin", adminSchema);

export default Admin;
