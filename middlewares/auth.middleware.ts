import { Request, Response, NextFunction } from "express";
import { destructToken } from "./utils/destructToken";
import { verifyToken } from "../utils/jwt.util";
import { StatusCodes } from "../@types";
import CustomError from "../Error/customError";

export const authMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return next(
      new CustomError(
        "Authorization header is missing",
        StatusCodes.HttpClientError.Unauthorized,
        "auth"
      )
    );
  }

  try {
    const token = destructToken(authHeader);
    const tokenPayload = verifyToken(token);

    req.user = {
      id: tokenPayload.sub,
      role: tokenPayload.role,
    };

    next();
  } catch (err: unknown) {
    console.log("Auth error:", err);
    return next(
      new CustomError(
        "Invalid or expired token",
        StatusCodes.HttpClientError.Unauthorized,
        "auth"
      )
    );
  }
};
