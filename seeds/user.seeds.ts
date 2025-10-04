import { faker } from "@faker-js/faker";
import { IUser } from "../src/user/user.entity";

const roles = ["admin", "coach", "student"] as const;

export function creatRandomUser() {
  const randomUser: Omit<IUser, "id" | "createdAt" | "updatedAt" | "courses"> =
    {
      name: faker.person.fullName(),
      email: faker.internet.email(),
      password: faker.internet.password(),
      role: faker.helpers.arrayElement(roles),
    };
  return randomUser;
}
