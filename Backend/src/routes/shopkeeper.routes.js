
import { Router } from "express";
import authMiddleware from "../middleware/auth.middleware.js";
import shopkeeperController from "../controller/shopkeeper.controller.js"



const shopkeeperRoutes = Router();

shopkeeperRoutes.use(authMiddleware);

shopkeeperRoutes.post("/add-products", shopkeeperController.addProduct);
shopkeeperRoutes.post("/get-products", shopkeeperController.getProduct);
shopkeeperRoutes.post("/create-sales", shopkeeperController.createSale);
shopkeeperRoutes.post("/get-sales", shopkeeperController.getSale);

export default shopkeeperRoutes;
