import { PrismaClient } from "../generated/prisma";
import { IBaseData, IBaseRepo } from "./types";
export abstract class BaseRepo<T extends IBaseData> implements IBaseRepo<T> {
  private modelName: keyof PrismaClient;
  protected prisma: PrismaClient;

  constructor(modelName: keyof PrismaClient) {
    this.prisma = new PrismaClient();
    this.modelName = modelName;
  }

  async create(data: Omit<T, "id" | "createdAt" | "updatedAt">): Promise<T> {
    const newItem = await (this.prisma[this.modelName] as any).create({
      data: data,
    });
    return newItem;
  }

  async findAll(): Promise<T[]> {
    const items = await (this.prisma[this.modelName] as any).findMany();
    return items;
  }

  async findById(id: number): Promise<T> {
    const item = await (this.prisma[this.modelName] as any).findUniqueOrThrow({
      where: { id: id },
    });
    return item;
  }

  async findBy<K extends keyof T>(propName: K, propValue: T[K]): Promise<T[]> {
    const items = await (this.prisma[this.modelName] as any).findMany({
      where: { [propName]: propValue },
    });
    return items;
  }

  async update(
    id: number,
    data: Partial<Omit<T, "id" | "createdAt" | "updatedAt">>
  ): Promise<T | null> {
    const updatedItem = await (this.prisma[this.modelName] as any).update({
      where: { id: id },
      data: data,
    });
    return updatedItem;
  }

  async delete(id: number): Promise<void> {
    await (this.prisma[this.modelName] as any).delete({
      where: { id: id },
    });
  }
}
