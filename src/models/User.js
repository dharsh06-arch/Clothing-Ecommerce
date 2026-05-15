import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    isAdmin: { type: Boolean, default: false },
    isVerified: { type: Boolean, default: false },
    oneTimePassword: { type: String },
    otpExpiry: { type: Date },
  },
  {
    timestamps: true,
  },
);

// ✅ FIX: prevent model overwrite in Next.js dev mode
const User = mongoose.models.User || mongoose.model("User", userSchema);

export default User;
