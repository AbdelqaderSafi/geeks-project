import { Request, Response } from "express";
import { BodyObject, StatusCodes } from "../../@types/index";
import { IBaseData } from "../shared/types";
import { removeKey } from "../../utils/object.util";
import { createArgon2Hash } from "../../utils/hash.util";
import CustomError from "../../Error/customError";
import userService from "./user.service";
import { IUser } from "./user.entity";
import { zodValidation } from "../../validation/utils/zodValidation";
import {
  createSchema,
  updateSchema,
} from "../../validation/schemas/user.schema";
import { CreateCoachDTO, UpdateDTO } from "./types/user.dto";

class UserController {
  async getUsers(req: Request, res: Response) {
    const users = await userService.getUsers();

    return res.success({
      success: true,
      data: users,
      statusCode: StatusCodes.HttpSuccess.OK,
      message: "Users retrieved successfully",
    });
  }

  async getCurrentUserInfo(req: Request, res: Response) {
    const id = req.user?.id;

    if (!id) {
      throw new CustomError(
        "Unauthorized!",
        StatusCodes.HttpClientError.Unauthorized,
        "user"
      );
    }

    const currentInfo = await userService.getUser(Number(id));

    if (!currentInfo) {
      throw new CustomError(
        "User not found!",
        StatusCodes.HttpClientError.NotFound,
        "user"
      );
    }

    return res.success({
      success: true,
      data: currentInfo,
      statusCode: StatusCodes.HttpSuccess.OK,
      message: "User info retrieved successfully",
    });
  }

  async getUser(req: Request<{ id: string }>, res: Response) {
    const id = req.params.id;

    if (!id) {
      throw new CustomError(
        "ID required!",
        StatusCodes.HttpClientError.BadRequest,
        "user"
      );
    }

    const user = await userService.getUser(Number(id));

    if (!user) {
      throw new CustomError(
        "User not found!",
        StatusCodes.HttpClientError.NotFound,
        "user"
      );
    }

    return res.success({
      success: true,
      data: user,
      statusCode: StatusCodes.HttpSuccess.OK,
      message: "User info retrieved successfully",
    });
  }

  async createCoach(
    req: Request<BodyObject, BodyObject, CreateCoachDTO>,
    res: Response
  ) {
    const coachData = req.body;

    const validData = zodValidation(createSchema, req.body, "user");

    const hashedPass = await createArgon2Hash(coachData.password);

    const newUser: Omit<IUser, keyof IBaseData | "role"> = {
      ...validData,
      password: hashedPass,
    };

    const createdCoach = await userService.createCoach(newUser);

    return res.success({
      success: true,
      data: createdCoach,
      statusCode: StatusCodes.HttpSuccess.Created,
      message: "Coach created successfully",
    });
  }

  async deleteUser(req: Request<{ id: string }>, res: Response) {
    const id = req.params.id;

    if (!id) {
      throw new CustomError(
        "ID required!",
        StatusCodes.HttpClientError.BadRequest,
        "user"
      );
    }

    const isDeleted = await userService.deleteUser(Number(id));

    // If deleteUser returns void, assume success; otherwise, handle errors inside deleteUser or make it return a boolean.
    // Remove the check for isDeleted since it is void.

    return res.success({
      success: true,
      data: { id },
      statusCode: StatusCodes.HttpSuccess.OK,
      message: "User deleted!",
    });
  }

  async updateCurrentUser(
    req: Request<BodyObject, BodyObject, UpdateDTO>,
    res: Response
  ) {
    const id = req.user?.id;

    if (!id) {
      throw new CustomError(
        "Unauthorized!",
        StatusCodes.HttpClientError.Unauthorized,
        "user"
      );
    }
    const newData = req.body;

    const validData = zodValidation(updateSchema, newData, "user");

    const updatedUser = await userService.updateUser(
      Number(id),
      validData as Partial<IUser>
    );

    if (!updatedUser) {
      throw new CustomError(
        "User not found!",
        StatusCodes.HttpClientError.NotFound,
        "user"
      );
    }

    return res.success({
      success: true,
      data: updatedUser,
      statusCode: StatusCodes.HttpSuccess.OK,
      message: "User updated successfully",
    });
  }
}

export default new UserController();
