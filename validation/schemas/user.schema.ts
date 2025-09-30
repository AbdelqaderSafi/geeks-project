import * as z from "zod";
import { IUser } from "../../src/user/user.entity";
import { ERoles } from "../../@types/index";
import { User } from "../../src/generated/prisma";
import { Role } from "../../src/generated/prisma";

export const userSchema = z.object({
  id: z.number(),
  name: z.string(),
  email: z.string(),
  role: z.enum([Role.ADMIN, Role.COACH, Role.STUDENT]),
  createdAt: z.date(),
  updatedAt: z.date(),
  password: z.string(),
}) satisfies z.ZodType<User>;

export const createSchema = userSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const updateSchema = userSchema
  .omit({
    id: true,
    createdAt: true,
    updatedAt: true,
    password: true,
  })
  .partial();
