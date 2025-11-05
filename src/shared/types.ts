export interface IBaseData {
  id: number;
  updatedAt: Date;
  createdAt: Date;
}

export interface IBaseRepo<T extends IBaseData> {
  create(data: Omit<T, "id" | "createdAt" | "updatedAt">): Promise<T>;
  findAll(): Promise<T[]>;
  findById(id: number): Promise<T | null>;
  findBy<K extends keyof T>(propName: K, propValue: T[K]): Promise<T[]>;
  update(
    id: number,
    data: Partial<Omit<T, "id" | "createdAt" | "updatedAt">>
  ): Promise<T | null>;
  delete(id: number): Promise<void>;
}
