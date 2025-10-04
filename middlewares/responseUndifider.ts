import { ApiFail, ApiSuccess, Meta } from "../@types";
import { NextFunction, Request, RequestHandler, Response } from "express";
import {
  calculatePagination,
  calculatePaginationMetaParms,
} from "../utils/api.util";

export const responseUnifider: RequestHandler = (
  req: Request,
  res: Response<ApiSuccess | ApiFail>,
  next: NextFunction
) => {
  res.success = <T>(resPayload: ApiSuccess<T>) => {
    res.status(200).json(resPayload);
  };
  res.pagination = <T>(
    resPayload: ApiSuccess<T>,
    meta: calculatePaginationMetaParms
  ) => {
    res.status(200).json({ ...resPayload, meta: calculatePagination(meta) });
  };

  res.created = <T>(resPayload: ApiSuccess<T>) => {
    res.status(201).json(resPayload);
  };

  res.error = (resPayload: ApiFail) => {
    res.status(resPayload.statusCode).json(resPayload);
  };

  next();
};
