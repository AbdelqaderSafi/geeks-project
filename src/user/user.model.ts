import mongoose from "mongoose";
import { IUser } from "./user.entity";

const userSchema = new mongoose.Schema<IUser>(
  {
    name: String,
    id: String,
    email: { type: String, unique: true },
    password: String,
    role: String,
    courses: [{ type: mongoose.Schema.ObjectId, ref: "Course" }],
  },
  { timestamps: true }
);

export const UserModel = mongoose.model<IUser>("User", userSchema);
