import { createRandomCourse } from "../../seeds/course.seed";
import { faker } from "@faker-js/faker";

export const COURSES_DATA = faker.helpers.multiple(createRandomCourse, {
  count: 5,
});
