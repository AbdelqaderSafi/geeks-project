import {
  adminAuthedTestAgent,
  coachAuthedTestAgent,
  studentAuthedTestAgent,
  adminUser,
  coachUser,
  studentUser,
} from "./helper/supertest.helper";
import userRepo from "../user/user.repo";

describe("user routes endpoint", () => {
  beforeEach(async () => {
    const existingCoach = await userRepo.findBy(
      "email",
      "test-coach@example.com"
    );
    if (existingCoach) {
      await userRepo.delete(existingCoach.id);
    }

    const existingDeleteUser = await userRepo.findBy(
      "email",
      "delete-me@example.com"
    );
    if (existingDeleteUser) {
      await userRepo.delete(existingDeleteUser.id);
    }
  });

  describe("GET /api/v1/users", () => {
    it("should return array of users for admin", async () => {
      const response = await adminAuthedTestAgent.get("/api/v1/users");

      expect(response.statusCode).toBe(200);
      expect(response.body).toEqual({
        data: expect.objectContaining({
          data: expect.any(Array),
          totalRecords: expect.any(Number),
        }),
        message: "Users retrieved successfully",
        statusCode: 200,
        success: true,
        meta: expect.objectContaining({
          page: expect.any(Number),
          limit: expect.any(Number),
          totalPages: expect.any(Number),
          totalRecords: expect.any(Number),
        }),
      });

      if (response.body.data.data.length) {
        const userArr = response.body.data.data;
        expect(userArr[0]).toMatchObject({
          name: expect.any(String),
          email: expect.any(String),
          role: expect.any(String),
        });
      }
      console.log(response.body, "All users");
      console.log(`I'm a ${adminUser.role}`);
    });
  });

  describe("GET /api/v1/users/me", () => {
    it("should return current user info for authenticated user", async () => {
      const response = await adminAuthedTestAgent.get("/api/v1/users/me");

      expect(response.statusCode).toBe(200);
      expect(response.body).toEqual({
        success: true,
        data: expect.objectContaining({
          name: adminUser.name,
          email: adminUser.email,
          role: adminUser.role,
        }),
        statusCode: 200,
        message: "User info retrieved successfully",
      });

      console.log(response.body, "Current user info");
    });

    it("should work for coach users", async () => {
      const response = await coachAuthedTestAgent.get("/api/v1/users/me");

      expect(response.statusCode).toBe(200);
      expect(response.body.data).toMatchObject({
        name: coachUser.name,
        email: coachUser.email,
        role: coachUser.role,
      });
    });

    it("should work for student users", async () => {
      const response = await studentAuthedTestAgent.get("/api/v1/users/me");

      expect(response.statusCode).toBe(200);
      expect(response.body.data).toMatchObject({
        name: studentUser.name,
        email: studentUser.email,
        role: studentUser.role,
      });
    });
  });
});
