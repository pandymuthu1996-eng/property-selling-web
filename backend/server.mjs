
import dotenv from "dotenv";
import cors from "cors";
import express from "express";
import  db  from "./db.mjs";
import authRoutes from "./routes/auth.mjs";

const app = express();
dotenv.config();

// middlewares
app.use(cors());
app.use(express.json());
// route groups
app.use("/api/auth", authRoutes);

// http server running port
app.listen(5000,()=>console.log("Server running on port 5000"));