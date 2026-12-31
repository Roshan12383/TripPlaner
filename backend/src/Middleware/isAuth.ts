import { NextFunction, Request,Response } from "express"
import { auth } from "../config/firebase.js";
import { prisma } from "../config/prisma.js";

export const isAuth=async(req:Request,res:Response,next:NextFunction)=>{
      const sessionCookie=req.cookies?.token
      if(!sessionCookie){
        return res.status(400).json({message:"Please Login First",success:false})
      }

      let firebaseUid:string;

      try {
        const decodedToken=await auth.verifySessionCookie(sessionCookie,true);
        firebaseUid=decodedToken.uid;
      } catch (error) {
         return res.status(401).json({message:"Invalid or expired session.Please login again.",success:false})
      }


      try {
        const user=await prisma.user.findUnique({
            where:{
                firebaseUid
            },select:{
                id:true,
                firebaseUid:true,
                email:true,
                name:true,
                photoUrl:true,
                role:true,
                tripCoins:true
            }
        })

        if(!user){
             return res.status(404).json({message:"User not found.",success:false})
        }
        req.user=user
        next();
      } 
      catch (error) {
        return res.status(500).json({message:"Failed to authenticate user",success:false})
      } 
  }
