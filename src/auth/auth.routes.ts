import { RequestHandler, Router } from "express";
import authController from "./auth.controller";
import { authMiddleware } from "../../middlewares/auth.middleware";

const router = Router();

router.post("/sign-in", authController.signIn);

router.post("/sign-up", authController.signUp);

export const authRouter = router;
