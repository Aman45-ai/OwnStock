import { Router } from "express";
import authController from "../controller/user.controller.js";
const authRouter = Router();

authRouter.post("/register", authController.signup);
authRouter.post("/login", authController.login);
authRouter.post("/refresh-token", authController.newToken);
authRouter.post("/logout", authController.logout);
authRouter.post("/me", authController.me);

export default authRouter;
