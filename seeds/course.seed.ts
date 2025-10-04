import { faker } from "@faker-js/faker";
import { ICourse } from "../src/course/course.entity";

export function createRandomCourse() {
  const randomCourse: Omit<
    ICourse,
    "id" | "createdAt" | "updatedAt" | "coachId" | "students"
  > = {
    title: faker.lorem.sentence(3),
    description: faker.lorem.sentence(8),
    image: faker.image.avatar(),
  };
  return randomCourse;
}
