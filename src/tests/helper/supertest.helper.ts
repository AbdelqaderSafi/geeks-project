import { app } from "../../server";
import { USERS_DATA } from "../../user/user.data";
import supertest from "supertest";
import { generateToken } from "../../../utils/jwt.util";

export const user1 = USERS_DATA[0]!;

// Create explicit test users with known roles
export const adminUser = {
  id: "64a7f0c2e1b8c9a1b2c3d4e6",
  name: "Test Admin User",
  email: "admin@test.com",
  role: "admin" as const,
};

export const coachUser = {
  id: "64a7f0c2e1b8c9a1b2c3d4e8",
  name: "Test Coach User",
  email: "coach@test.com",
  role: "coach" as const,
};

export const studentUser = {
  id: "64a7f0c2e1b8c9a1b2c3d4e7",
  name: "Test Student User",
  email: "student@test.com",
  role: "student" as const,
};

const adminToken = generateToken({
  email: adminUser.email,
  name: adminUser.name,
  role: adminUser.role,
  sub: adminUser.id,
});

const coachToken = generateToken({
  email: coachUser.email,
  name: coachUser.name,
  role: coachUser.role,
  sub: coachUser.id,
});

const studentToken = generateToken({
  email: studentUser.email,
  name: studentUser.name,
  role: studentUser.role,
  sub: studentUser.id,
});

// Legacy tokens for backward compatibility with course tests
let generalToken = generateToken({
  email: user1.email,
  name: user1.name,
  role: user1.role,
  sub: "64a7f0c2e1b8c9a1b2c3d4e5",
});

let adminAndCoachToken = adminToken;
let studentTokenLegacy = studentToken;

// Test agents for specific user types
export const adminAuthedTestAgent = supertest
  .agent(app)
  .set("AUTHORIZATION", `Bearer ${adminToken}`);

export const coachAuthedTestAgent = supertest
  .agent(app)
  .set("AUTHORIZATION", `Bearer ${coachToken}`);

export const studentAuthedTestAgent = supertest
  .agent(app)
  .set("AUTHORIZATION", `Bearer ${studentToken}`);

// Legacy test agents for backward compatibility with course tests
export const authedTestAgent = supertest
  .agent(app)
  .set("AUTHORIZATION", `Bearer ${generalToken}`);

export const adminAndCoachAuthedTestAgent = supertest
  .agent(app)
  .set("AUTHORIZATION", `Bearer ${adminAndCoachToken}`);

export const studntAuthedTestAgent = supertest
  .agent(app)
  .set("AUTHORIZATION", `Bearer ${studentTokenLegacy}`);
