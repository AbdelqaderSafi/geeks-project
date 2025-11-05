import { faker } from "@faker-js/faker";
import { IUser } from "../src/user/user.entity";
import { Role, User } from "../src/generated/prisma";

export function createRandomUser() {
  const rolesArray = Object.values(Role);

  const randomUser: Omit<User, "id"> = {
    email: faker.internet.email(),
    name: faker.person.fullName(),
    password: faker.internet.password(),
    role: faker.helpers.arrayElement(rolesArray),
    createdAt: new Date(),
    updatedAt: new Date(),
  };
  return randomUser;
}
