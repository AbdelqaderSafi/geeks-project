import { Router } from "express";
import userController from "./user.controller";
import { authMiddleware } from "../../middlewares/auth.middleware";
import { rolesMiddleware } from "../../middlewares/roles.middleware";

const router = Router();

router.use(authMiddleware);

router.get("/", rolesMiddleware(["ADMIN"]), userController.getUsers);

router.get("/me", userController.getCurrentUserInfo);

router.put("/me", userController.updateCurrentUser);

router.get("/:id", rolesMiddleware(["ADMIN"]), userController.getUser);

router.post("/coach", rolesMiddleware(["ADMIN"]), userController.createCoach);

router.delete("/:id", rolesMiddleware(["ADMIN"]), userController.deleteUser);

export const userRouter = router;
