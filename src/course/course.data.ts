import { createRandomCourse } from "../../seeds/course.seed";
import { ICourse } from "./course.entity";
import { faker } from "@faker-js/faker";

const coursesWithoutId = faker.helpers.multiple(createRandomCourse, {
  count: 5,
});

export const COURSES_DATA: ICourse[] = coursesWithoutId.map(
  (course, index) => ({
    ...course,
    id: index + 1,
  })
);
