import { IBaseData } from "../shared/types";
// import { User } from "./user.entity";
import userRepo from "./user.repo";
import CustomError from "../../Error/customError";
import { StatusCodes } from "../../@types";
import { CreateCoachDTO, UpdateDTO } from "./types/user.dto";
import { User } from "../generated/prisma";
import { Role } from "../generated/prisma";

class UserService {
  async isExist(id: User["id"]) {
    return await userRepo.findById(id);
  }
  async isExistbyEmail(email: User["email"]) {
    return await userRepo.findByEmail(email);
  }

  async isDuplicated(email: User["email"]) {
    const isExist = await this.getUserByEmail(email);

    return Boolean(isExist);
  }

  async getUsers() {
    return await userRepo.findAll();
  }

  async getUser(id: number) {
    return await userRepo.findById(id);
  }

  async getUserByEmail(email: string) {
    return await userRepo.findByEmail(email);
  }

  async createUser(userData: Omit<User, keyof IBaseData | "role">) {
    const isExist = await this.isExistbyEmail(userData.email);

    return await userRepo.create({ ...userData, role: "STUDENT" });
  }

  async createCoach(coachData: CreateCoachDTO) {
    const isExist = await this.isExistbyEmail(coachData.email);

    if (isExist) {
      throw new CustomError(
        "User already exist!",
        StatusCodes.HttpClientError.Conflict,
        "auth"
      );
    }

    return await userRepo.create({ ...coachData, role: "COACH" });
  }

  async updateUser(id: number, newData: UpdateDTO) {
    const isExist = await this.isExist(id);

    if (!isExist) {
      throw new CustomError(
        "User not found",
        StatusCodes.HttpClientError.NotFound,
        "user"
      );
    }

    if (newData.email) {
      const isDuplicate = await this.isDuplicated(newData.email);

      if (isDuplicate) {
        throw new CustomError(
          "Email already exist!",
          StatusCodes.HttpClientError.Conflict,
          "auth"
        );
      }
    }

    return await userRepo.update(id, newData);
  }

  async deleteUser(id: number) {
    return await userRepo.delete(id);
  }
}

export default new UserService();
