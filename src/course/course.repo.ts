import { BaseRepo } from "../shared/baseRepo";
import { Course } from "../generated/prisma";

class CourseRepo extends BaseRepo<Course> {
  constructor() {
    super("course");
  }
}

export default new CourseRepo();
