import mongoose, { ObjectId } from "mongoose";
import { TRoles } from "../../@types";
import { IBaseData } from "../shared/types";

export interface IUser extends IBaseData {
  id: string;
  name: string;
  email: string;
  password: string;
  role: TRoles;
  courses: ObjectId[];
}
