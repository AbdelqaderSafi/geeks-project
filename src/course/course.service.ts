import { ICourse } from "./course.entity";
import courseRepo from "./course.repo";
import CustomError from "../../Error/customError";
import { StatusCodes } from "../../@types";
import { CreatCourseDTO, UpdateCourseDTO } from "./types/course.dto";

class CourseService {
  async isDuplicate(title: string, desc: string) {
    const { data: courses } = await this.getCourses();

    const existing = courses.find(
      (course) => course.title === title && course.description === desc
    );

    return Boolean(existing);
  }

  isExist(id: ICourse["id"]) {
    return courseRepo.findById(id);
  }

  async createCourse(courseData: CreatCourseDTO) {
    const isDuplicate = await this.isDuplicate(
      courseData.title,
      courseData.description
    );

    if (isDuplicate) {
      throw new CustomError(
        "Course already exists",
        StatusCodes.HttpClientError.BadRequest,
        "course"
      );
    }

    return courseRepo.create(courseData);
  }

  getCourses(page = 1, limit = 10) {
    return courseRepo.findAll(page, limit);
  }

  async getCourse(id: ICourse["id"]) {
    const course = await courseRepo.findById(id);
    if (!course) {
      return null;
    }
    await course.populate("coachId");
    await course.populate("students");
    return course;
  }

  async deleteCourse(id: ICourse["id"]) {
    const existing = await this.isExist(id);

    if (!existing) {
      throw new CustomError(
        "Course not found",
        StatusCodes.HttpClientError.NotFound,
        "course"
      );
    }
    return courseRepo.delete(id);
  }

  async updateCourse(id: ICourse["id"], courseData: UpdateCourseDTO) {
    const existing = await this.isExist(id);

    if (!existing) {
      throw new CustomError(
        "Course not found",
        StatusCodes.HttpClientError.NotFound,
        "course"
      );
    }

    return courseRepo.update(id, courseData);
  }
}

export default new CourseService();
