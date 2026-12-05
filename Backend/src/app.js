import express from "express";
import connectDB from "./db/db.js";
import authRouter from "./routes/auth.routes.js";
import cookieParser from 'cookie-parser'

connectDB()

const app = express()

app.use(express.json())
app.use(cookieParser())

app.use("/api/auth",authRouter)

export default app