import BaseRepo from "../shared/baseRepo";
import { ICourse } from "./course.entity";
import { CourseModel } from "./course.model";

class CourseRepo extends BaseRepo<ICourse> {
  constructor() {
    super(CourseModel);
  }
}

export default new CourseRepo();
