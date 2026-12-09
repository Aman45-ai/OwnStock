import express from "express";
import connectDB from "./db/db.js";
import authRoutes from "./routes/auth.routes.js";
import cookieParser from "cookie-parser";
import individualRoutes from "./routes/individual.routes.js";
import shopkeeperRoutes from "./routes/shopkeeper.routes.js";
import adminRoutes from "./routes/admin.routes.js";
import cors from "cors"

await connectDB();

const app = express();

app.use(
  cors({
    origin: ["http://localhost:5173", process.env.CLIENT_URL],
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", authRoutes);
app.use("/api/individual", individualRoutes);
app.use("/api/shopkeeper", shopkeeperRoutes);
app.use("/api/admin", adminRoutes);

export default app;
