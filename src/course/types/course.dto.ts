import { IBaseData } from "../../shared/types";
import { ICourse } from "../course.entity";

export type CreatCourseDTO = Pick<
  ICourse,
  "title" | "description" | "image" | "coachId"
>;

export type UpdateCourseDTO = Omit<Partial<ICourse>, keyof IBaseData>;
