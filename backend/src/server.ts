import express from "express"
import dotenv from "dotenv"
dotenv.config();
import { Request, Response } from "express";
import { connectDB } from "./config/prisma.js";
import authRouter from "./routes/auth.route.js";
import cors from "cors"
import cookieParser from "cookie-parser"


const app=express();
const port= process.env.PORT ||4005;

app.use(cors({
    origin: process.env.FRONTEND_URL,
    credentials:true
}))

app.use(express.json())
app.use(cookieParser())


app.get("/health",(req:Request,res:Response)=>{
   res.json({message:"Server is Running"})
})

app.use("/api/auth",authRouter)

app.listen(port,()=>{
    console.log(`Server running on http://localhost:${port}`)
    connectDB()
})

