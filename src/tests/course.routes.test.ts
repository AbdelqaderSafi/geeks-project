import { createRandomCourse } from "../../seeds/course.seed";
import {
  adminAndCoachAuthedTestAgent,
  authedTestAgent,
  studntAuthedTestAgent,
  user1,
} from "./helper/supertest.helper";
import { extractFields } from "../../utils/object.util";
import courseRepo from "../course/course.repo";
import { CreatCourseDTO } from "../course/types/course.dto";

describe("course routes endpoint", () => {
  beforeEach(async () => {
    // Clean up database before each test
    const existingCourse = await courseRepo.findBy("title", "Introduction to TypeScript");
    if (existingCourse) {
      await courseRepo.delete(existingCourse.id);
    }
  });

  describe("/api/v1/course", () => {
    it("should return array of courses", async () => {
      const response = await authedTestAgent.get("/api/v1/course");
      expect(response.statusCode).toBe(200);
      expect(response.body).toEqual({
        data: expect.any(Array),
        message: "Courses retrieved successfully",
        statusCode: 200,
        success: true,
      });
      if (response.body.data.length) {
        const userArr = response.body.data;
        expect(userArr[0]).toMatchObject({
          title: expect.any(String),
          description: expect.any(String),
        });
      }
      console.log(response.body, "All courses");
      console.log(response.body.data[0], "The first course");
      console.log(`I'm a ${user1.role}`);
    });
    it("should return empty array", async () => {
      const response = await authedTestAgent.get("/api/v1/course");

      expect(response.statusCode).toBe(200);

      expect(response.body).toEqual({
        data: [],
        message: "There are no courses yet",
        statusCode: 204,
        success: true,
      });

      console.log(response.body, "data");
      console.log(`I'm a ${user1.role}`);
    });
  });

  describe("/api/v1/course", () => {
    it("should create course and return course", async () => {
      const newCourseSeed: CreatCourseDTO = {
        title: "Introduction to TypeScript",
        description:
          "Learn the basics of TypeScript, a typed superset of JavaScript that compiles to plain JavaScript.",
        image: "https://example.com/images/typescript-course.jpg",
        coachId: "64a7f0c2e1b8c9a1b2c3d4e5",
      };

      const newCourse = extractFields(newCourseSeed, ["title", "description", "image", "coachId"]);
      const response = await adminAndCoachAuthedTestAgent
        .post("/api/v1/course")
        .send(newCourse);

      expect(response.body).toEqual({
        success: true,
        data: expect.objectContaining({
          title: newCourse.title,
          description: newCourse.description,
        }),
        statusCode: 201,
        message: "Course created successfully",
      });

      console.log(`I'm a ${user1.role}`);
      console.log(response.body, "The course was created");

      const createdCourse = await courseRepo.findBy("title", newCourse.title);
      console.log("Created course from DB:", createdCourse);
      console.log("Number of keys:", Object.keys(createdCourse!).length);
      expect(createdCourse).toBeDefined();
      expect(createdCourse).toHaveProperty("title", newCourse.title);
      expect(createdCourse).toHaveProperty("description", newCourse.description);
      expect(createdCourse).toHaveProperty("_id");
    });

    it("Missing required fields", async () => {
      const newCourse = extractFields(createRandomCourse(), [
        "title",
        "description",
      ]);
      const response = await adminAndCoachAuthedTestAgent
        .post("/api/v1/course")
        .send(newCourse);

      console.log(`I'm a ${user1.role}`);

      expect(response.body.data).toHaveProperty("description");
      expect(response.body.data).toHaveProperty("title");
    });

    it("STUDENT cannot create a course", async () => {
      const newCourse = extractFields(createRandomCourse(), [
        "title",
        "description",
      ]);
      const response = await studntAuthedTestAgent
        .post("/api/v1/course")
        .send(newCourse);
      console.log(`I'm a ${user1.role}`);
      expect(response.body).toEqual({
        success: false,
        statusCode: 403,
        message: "You do not have sufficient permissions to access this route!",
      });
    });
  });
});
