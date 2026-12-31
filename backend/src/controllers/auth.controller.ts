import { auth } from "../config/firebase.js";
import { prisma } from "../config/prisma.js";
import type { CookieOptions, Request, Response } from "express";
import "dotenv/config"

interface googleAuthBody{
    firebaseToken: string
}

const cookieOptions:CookieOptions={
    httpOnly: true,
    secure: process.env.SECURE==="true",
    sameSite: process.env.SAME_SITE==="none" ? "none":"strict",
    maxAge: 7*24*60*60*1000,
    path:"/"
}
export const googleAuth=async(req:Request<{},{},googleAuthBody>,res:Response)=>{
    try {
        const {firebaseToken}=req.body;
        if(!firebaseToken || typeof firebaseToken !== "string"){
            return res.status(400).json({message:"firebaseToken is required",success:false})
        }

        const decodedToken=await auth.verifyIdToken(firebaseToken,true);

        const {uid:firebaseUid,email,name,picture,email_verified}  = decodedToken

        if(!email || !email_verified){
            return res.status(400).json({message:"Verified Email is required",success:false})
        }

        const user=await prisma.user.upsert({
            where:{
                firebaseUid,
            },update:{
                email,name:name || null,photoUrl:picture || null
            },create:{
                firebaseUid,email,name:name||null,photoUrl:picture||null
            }
        })

        const cookieSession=await auth.createSessionCookie(firebaseToken,
            {
                expiresIn:cookieOptions.maxAge!,
            }
        )

        res.cookie("token",cookieSession,cookieOptions);

        return res.status(200).json({message:"Google Login Successfully",success:true,user:{
            id:user.id,
            name:user.name,
            email:user.email,
            photoUrl:user.photoUrl,
            role:user.role,
            tripCoins:user.tripCoins
        }})
    } catch (error) {
        console.log(error);
        return res.status(500).json({message:"Google Authentication Failed",success:false})
    }
}



export const logOut=async(req:Request,res:Response)=>{
   try {
       res.clearCookie("token",cookieOptions);
       return res.status(200).json({message:"LogOut SuccessFully ",success:true})
   } catch (error) {
    return res.status(500).json({message:"LogOut Failed",success:false})
   }
}


export const getCurrentUser=async(req:Request,res:Response)=>{
  try {
    if(!req.user){
       return res.status(400).json({message:"Unauthorized",success:false})
    }
    
    const{id,name,email,photoUrl,role,tripCoins}=req.user

    return res.status(200).json({message:"Current User Fetched Successfully",success:true,user:{id,name,email,photoUrl,role,tripCoins}})
  } catch (error) {
    console.log(error);
    return res.status(500).json({message:"Current User not found",success:false})
  }
}