import mongoose from "mongoose";
import { ICourse } from "./course.entity";

const courseSchema = new mongoose.Schema<ICourse>(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    image: { type: String, default: null },
    students: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    coachId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
    toJSON: {
      virtuals: true,
      transform: (doc, ret) => {
        if (ret.coachId) {
          ret.coachId = ret.coachId.toString();
        }
        if (ret.students && Array.isArray(ret.students)) {
          ret.students = ret.students.map((student: any) =>
            typeof student === "object" && student._id
              ? student._id.toString()
              : student.toString()
          );
        }
        delete (ret as any)._id;
        return ret;
      },
    },
  }
);

export const CourseModel = mongoose.model<ICourse>("Course", courseSchema);
