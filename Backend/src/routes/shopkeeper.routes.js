
import { Router } from "express";
import authMiddleware from "../middleware/auth.middleware.js";

import inventoryController from "../controller/shopkeeper/inventory.controller.js";


const shopkeeperRoutes = Router();

shopkeeperRoutes.use(authMiddleware);

shopkeeperRoutes.post("/add-products", inventoryController.addProduct);
shopkeeperRoutes.post("/get-products", inventoryController.getProduct);
shopkeeperRoutes.post("/create-sales", inventoryController.createSale);
shopkeeperRoutes.post("/get-sales", inventoryController.getSale);

export default shopkeeperRoutes;
