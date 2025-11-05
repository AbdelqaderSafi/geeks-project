import * as z from "zod";

export const courseSchema = z.object({
  id: z.number(),
  title: z.string(),
  description: z.string(),
  image: z.string().nullable(),
  createdAt: z.date(),
  updatedAt: z.date(),
  coachId: z.number(),
});

export const createCourseSchema = courseSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const updateCourseSchema = courseSchema
  .omit({
    id: true,
    createdAt: true,
    updatedAt: true,
  })
  .partial();
