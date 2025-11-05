import { ICourse } from "./course.entity";
import courseRepo from "./course.repo";
import CustomError from "../../Error/customError";
import { StatusCodes } from "../../@types";
import { CreatCourseDTO, UpdateCourseDTO } from "./types/course.dto";

class CourseService {
  async isDuplicate(title: string, desc: string): Promise<boolean> {
    const courses = await this.getCourses();

    const existing = courses.find(
      (course) => course.title === title && course.description === desc
    );

    return Boolean(existing);
  }

  async isExist(id: ICourse["id"]) {
    return await courseRepo.findById(id);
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

    return await courseRepo.create(courseData);
  }

  async getCourses() {
    return await courseRepo.findAll();
  }

  async getCourse(id: ICourse["id"]) {
    return await courseRepo.findById(id);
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
    return await courseRepo.delete(id);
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

    return await courseRepo.update(id, courseData);
  }
}

export default new CourseService();
