import { ZodType } from "zod";
import { userSchema } from "./user.schema";
import { TLoginDTO, TSignUpDTO } from "../../src/auth/types/auth.dto";
export const signUpSchema = userSchema.pick({
  password: true,
  name: true,
  email: true,
  role: true,
}) satisfies ZodType<TSignUpDTO>;

export const signInSchema = userSchema.pick({
  email: true,
  password: true,
}) satisfies ZodType<TLoginDTO>;
