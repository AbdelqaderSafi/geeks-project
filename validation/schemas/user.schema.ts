import * as z from "zod";
import { IUser } from "../../src/user/user.entity";
import { ERoles } from "../../@types/index";

export const userSchema = z.object({
  name: z.string(),
  email: z.string().min(1),
  role: z.enum([ERoles.ADMIN, ERoles.COACH, ERoles.STUDENT]),
  password: z.string(),
}) satisfies z.ZodType<Pick<IUser, "name" | "email" | "role" | "password">>;

export const createCoachSchema = userSchema.omit({
  role: true,
}) satisfies z.ZodType<Pick<IUser, "name" | "email" | "password">>;

export const updateSchema = userSchema
  .omit({
    id: true,
    createdAt: true,
    updatedAt: true,
    password: true,
  })
  .partial();
