import { Router } from "express";
import authController from "../controller/user.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";
import authValidation from "../middleware/auth.validation.js";

const authRoutes = Router();

authRoutes.post("/register", authValidation.validateRegister, authController.signup);
authRoutes.post("/login", authValidation.validateLogin, authController.login);
authRoutes.post("/refresh-token", authController.newToken);
authRoutes.post("/logout", authMiddleware, authController.logout);
authRoutes.post("/me", authMiddleware, authController.me);

export default authRoutes;
