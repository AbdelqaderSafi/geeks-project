import { faker } from "@faker-js/faker";
import { Course } from "../src/generated/prisma";

export function createRandomCourse() {
  const randomCourse: Omit<Course, "id"> = {
    title: faker.lorem.sentence(),
    description: faker.lorem.sentence(),
    image: faker.image.url(),
    createdAt: new Date(),
    updatedAt: new Date(),
    coachId: faker.number.int(),
  };
  return randomCourse;
}
