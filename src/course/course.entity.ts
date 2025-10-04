import { IBaseData } from "../shared/types";

export interface ICourse extends IBaseData {
  id: string;
  title: string;
  description: string;
  image?: string;
  coachId?: string;
  students?: string[];
}
