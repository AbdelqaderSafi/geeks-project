export interface IBaseData {
  id: string;
  updatedAt: Date;
  createdAt: Date;
}
export interface IBaseRepo<T extends IBaseData> {
  create: (data: Omit<T, "id" | "createdAt" | "updatedAt">) => Promise<T>;
  findAll: (
    page: number,
    limit: number
  ) => Promise<{ data: T[]; totalRecords: number }>;
  findById: (id: string) => Promise<T | null>;
  findBy: <K extends keyof T>(
    propName: K,
    propValue: T[K]
  ) => Promise<T | null>;
  update: (id: string, data: Partial<T>) => Promise<T | null>;
  delete: (id: string) => Promise<T | null>;
}
