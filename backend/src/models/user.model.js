import mongoose, { Schema } from "mongoose";

const userSchema = new mongoose.Schema(
  {
    userName: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true },
    isAdmin: { type: Boolean },
  },
  { timestamps: true },
);

export const User = mongoose.model("User", userSchema);
