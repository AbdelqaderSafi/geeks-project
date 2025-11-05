import { faker } from "@faker-js/faker";
import { IUser } from "./user.entity";
import { createRandomUser } from "../../seeds/user.seeds";
import { User } from "../generated/prisma";

export const usersWithoutId = faker.helpers.multiple(createRandomUser, {
  count: 3,
});

export const USERS_DATA: User[] = usersWithoutId.map((user, index) => ({
  ...user,
  id: index + 1,
}));
