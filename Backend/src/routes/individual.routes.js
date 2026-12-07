import { Router } from "express";
import individualController from "../controller/individual.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";

const individualRoutes = Router()
individualRoutes.use(authMiddleware)

individualRoutes.post("/products", individualController.addProduct)
individualRoutes.get("/products", individualController.getProduct)
individualRoutes.get("/products/:productId", individualController.getSingleProduct)
individualRoutes.delete("/products/:productId", individualController.deleteProduct)

individualRoutes.post("/documents", individualController.addDocument)
individualRoutes.get("/documents", individualController.getDocument)
individualRoutes.get("/documents/:documentId", individualController.getSingleDocument)
individualRoutes.delete("/documents/:documentId", individualController.deleteDocument)

individualRoutes.post("/insurances", individualController.addInsurance)
individualRoutes.get("/insurances", individualController.getInsurance)
individualRoutes.get("/insurances/:insuranceId", individualController.getSingleInsurance)
individualRoutes.delete("/insurances/:insuranceId", individualController.deleteInsurance)

export default individualRoutes