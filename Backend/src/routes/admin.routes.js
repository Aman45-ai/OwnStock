
import { Router } from "express";

import adminController from "../controller/admin/admin.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";
import adminMiddleware from "../middleware/admin.middleware.js";

const adminRoutes = Router();

adminRoutes.use(authMiddleware, adminMiddleware);

adminRoutes.get("/users", adminController.getAllUsers);
adminRoutes.get("/users/shopkeepers", adminController.getAllShopkeepers);
adminRoutes.get("/users/individuals", adminController.getAllIndividuals);
adminRoutes.get("/dashboard/stats", adminController.getDashboardStats);

export default adminRoutes;
