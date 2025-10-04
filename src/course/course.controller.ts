import { Request, Response } from "express";
import courseService from "./course.service";
import { BodyObject, StatusCodes } from "../../@types";
import { ICourse } from "./course.entity";
import { deleteImage } from "../../utils/img.util";
import path from "node:path";
import { zodValidation } from "../../validation/utils/zodValidation";
import {
  courseSchema,
  updateCourseSchema,
} from "../../validation/schemas/course.schemas";
import { CreatCourseDTO, UpdateCourseDTO } from "./types/course.dto";
import { calculatePagination } from "../../utils/api.util";

class CourseController {
  async getCourses(
    req: Request<{}, {}, {}, { page?: number; limit?: number }>,
    res: Response
  ) {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;

    const courses = await courseService.getCourses(page, limit);
    return res.pagination(
      {
        success: true,
        data: courses,
        statusCode: StatusCodes.HttpSuccess.OK,
        message: "Courses retrieved successfully",
      },
      calculatePagination({ page, limit, totalRecords: courses.totalRecords })
    );
  }

  async getCourseById(req: Request<{ id: string }>, res: Response) {
    const id = req.params.id;

    if (!id) {
      return res.error({
        success: false,
        statusCode: StatusCodes.HttpClientError.BadRequest,
        message: "id is required",
      });
    }

    const course = await courseService.getCourse(id);

    if (!course) {
      return res.error({
        success: false,
        statusCode: StatusCodes.HttpClientError.NotFound,
        message: "Course not found",
      });
    }

    return res.success({
      success: true,
      data: course,
      statusCode: StatusCodes.HttpSuccess.OK,
      message: "Course retrieved successfully",
    });
  }

  async createCourse(
    req: Request<BodyObject, BodyObject, CreatCourseDTO>,
    res: Response
  ) {
    const courseData = req.body;

    const validData = zodValidation(courseSchema, courseData, "course");

    const defaultImagePath =
      "/images/42453009_1107123126122822_5845019373923729408_n.png";
    const image = req.file ? `/images/${req.file.filename}` : defaultImagePath;

    const course = await courseService.createCourse({ ...validData, image });

    return res.success({
      success: true,
      data: course,
      statusCode: StatusCodes.HttpSuccess.Created,
      message: "Course created successfully",
    });
  }

  async updateCourse(
    req: Request<{ id: string }, BodyObject, UpdateCourseDTO>,
    res: Response
  ) {
    const id = req.params.id;

    const courseData = req.body;

    const validData = zodValidation(updateCourseSchema, courseData, "course");

    const defaultImagePath =
      "/images/42453009_1107123126122822_5845019373923729408_n.png";
    const image = req.file ? `/images/${req.file.filename}` : defaultImagePath;

    const existing = await courseService.getCourse(id);

    if (!existing) {
      if (req.file) {
        await deleteImage(req.file.filename);
      }

      return res.error({
        success: false,
        statusCode: StatusCodes.HttpClientError.NotFound,
        message: "Course not found",
      });
    }

    const updatedCourse = await courseService.updateCourse(id, {
      ...(validData as UpdateCourseDTO),
      image,
    });

    if (image && existing.image && updatedCourse) {
      const oldName = path.basename(existing.image);

      await deleteImage(oldName);
    }

    return res.success({
      success: true,
      data: updatedCourse!,
      statusCode: StatusCodes.HttpSuccess.OK,
      message: "Course updated successfully",
    });
  }

  async deleteCourse(req: Request<{ id: string }>, res: Response) {
    const id = req.params.id;

    const course = await courseService.getCourse(id);

    if (!course) {
      return res.error({
        success: false,
        statusCode: StatusCodes.HttpClientError.NotFound,
        message: "Course not found",
      });
    }

    await courseService.deleteCourse(id);

    if (course.image) {
      const fileName = path.basename(course.image);

      await deleteImage(fileName);
    }

    return res.success({
      success: true,
      data: { id },
      statusCode: StatusCodes.HttpSuccess.OK,
      message: "Course deleted",
    });
  }
}

export default new CourseController();
