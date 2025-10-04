import "dotenv/config";
import { faker } from "@faker-js/faker";
import { creatRandomUser } from "./user.seeds";
import "../service/mongoose.service";
import { UserModel } from "../src/user/user.model";
import mongoose, { mongo } from "mongoose";

const seedDataInMongoose = async () => {
  while (mongoose.connection.readyState !== 1) {
    console.log("waiting for mongoose to connect");
    await new Promise((resolve) => setTimeout(resolve, 100));
  }

  const usersSeeds = faker.helpers.multiple(creatRandomUser, {
    count: 30,
  });
  await UserModel.create(usersSeeds);
  console.log("Seeding done!");
  process.exit(0);
};
seedDataInMongoose();
