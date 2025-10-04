import { IBaseData } from "../shared/types";
import { IUser } from "./user.entity";
import userRepo from "./user.repo";
import CustomError from "../../Error/customError";
import { StatusCodes } from "../../@types";
import { CreateCoachDTO, UpdateDTO } from "./types/user.dto";

class UserService {
  isExist(id: string) {
    return Boolean(userRepo.findById(id));
  }

  async isExistByEmail(email: IUser["email"]) {
    const user = await userRepo.findByEmail(email);
    return Boolean(user);
  }

  async isDuplicated(email: IUser["email"]) {
    const isExist = await this.getUserByEmail(email);

    return Boolean(isExist);
  }

  getUsers(page = 1, limit = 10) {
    return userRepo.findAll(page, limit);
  }

  getUser(id: string) {
    return userRepo.findById(id);
  }

  getUserByEmail(email: string) {
    return userRepo.findByEmail(email);
  }

  async createUser(userData: Omit<IUser, keyof IBaseData | "courses">) {
    const isExist = await this.isExistByEmail(userData.email);

    if (isExist) {
      throw new CustomError(
        "User already exists!",
        StatusCodes.HttpClientError.Conflict,
        "auth"
      );
    }
    const role = userData.role || "student";
    return userRepo.create({ ...userData, role, courses: [] });
  }

  async createCoach(coachData: CreateCoachDTO) {
    const isExist = await this.isExistByEmail(coachData.email);

    if (isExist) {
      throw new CustomError(
        "User already exist!",
        StatusCodes.HttpClientError.Conflict,
        "auth"
      );
    }

    return userRepo.create({
      ...coachData,
      role: "coach",
      courses: [],
    });
  }

  async updateUser(id: string, newData: UpdateDTO) {
    const isExist = this.isExist(id);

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

    return userRepo.update(id, newData);
  }

  deleteUser(id: string) {
    return userRepo.delete(id);
  }
}

export default new UserService();
