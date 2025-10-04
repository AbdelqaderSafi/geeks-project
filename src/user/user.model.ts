import mongoose from "mongoose";
import { IUser } from "./user.entity";
import { removeFields } from "../../utils/object.util";

const userSchema = new mongoose.Schema<IUser>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: {
      type: String,
      validate: {
        validator: (passwordValue: string) => passwordValue.length >= 6,
        message: "Password must be at least 6 characters long",
      },
    },
    role: {
      type: String,
      enum: ["student", "coach", "admin"],
      default: "student",
    },
    courses: [{ type: mongoose.Schema.Types.ObjectId, ref: "Course" }],
  },
  {
    timestamps: true,
    versionKey: false,
    toJSON: {
      virtuals: true,
      transform: (doc, ret) => {
        return removeFields(ret, ["_id", "__v"]);
      },
    },
  }
);

export const UserModel = mongoose.model<IUser>("User", userSchema);
