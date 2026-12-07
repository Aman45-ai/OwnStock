import express from "express";
import connectDB from "./db/db.js";
import authRoutes from "./routes/auth.routes.js";
import cookieParser from 'cookie-parser'
import individualRoutes from "./routes/individual.routes.js";

await connectDB()

const app = express()

app.use(express.json())
app.use(cookieParser())

app.use("/api/auth",authRoutes)
app.use("/api/individual",individualRoutes)

export default app