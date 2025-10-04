import * as z from "zod";
import { ICourse } from "../../src/course/course.entity";
import { objectIdSchema } from "../utils/zodValidation";

export const courseSchema = z.object({
  title: z.string(),
  description: z.string(),
  image: z.string(),
  coachId: objectIdSchema,
  students: z.array(objectIdSchema).optional().default([]),
}) satisfies z.ZodType<
  Pick<ICourse, "title" | "description" | "image" | "coachId" | "students">
>;

export const updateCourseSchema = courseSchema.partial();
