import mongoose, { Model, ObjectId } from "mongoose";
import { UserModel } from "../user/user.model";
import { IBaseData, IBaseRepo } from "./types";

export default class baseRepo<T extends IBaseData> implements IBaseRepo<T> {
  private modelName: Model<T>;

  constructor(modelName: Model<T>) {
    this.modelName = modelName;
  }
  create(data: Omit<T, keyof IBaseData>) {
    return this.modelName.create(data);
  }

  async findAll(page: number, limit: number) {
    const users = await this.modelName
      .find()
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .exec();

    const totalRecords = await this.modelName.countDocuments().exec();

    return { data: users, totalRecords };
  }

  findById(id: IBaseData["id"]) {
    return this.modelName.findById(id).exec();
  }

  findBy<K extends keyof T>(propName: K, propValue: T[K]) {
    return this.modelName
      .findOne({ [propName]: propValue } as Record<string, unknown>)
      .exec();
  }

  delete(id: IBaseData["id"]) {
    return this.modelName.findByIdAndDelete(id).exec();
  }

  update(id: IBaseData["id"], data: Partial<T>) {
    return this.modelName.findByIdAndUpdate(id, data, { new: true }).exec();
  }
}
