import dotenv from "dotenv"
dotenv.config();
import {PrismaPg} from "@prisma/adapter-pg";
import {PrismaClient} from "../generated/prisma/client.js";

const connectionString=process.env.DATABASE_URL;
if(!connectionString){
    throw new Error("Database_Url is missing")
}

const adapter = new PrismaPg({connectionString});
export const prisma=new PrismaClient({adapter})

export const connectDB=async()=>{
    try {
        await prisma.$connect()
        console.log("Database Connected")
    } catch (error) {
        console.log("Database Connection Failed",error);
        process.exit(1);
    }
}