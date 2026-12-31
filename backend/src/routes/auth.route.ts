import express from "express"
import { getCurrentUser, googleAuth, logOut } from "../controllers/auth.controller.js";
import { isAuth } from "../Middleware/isAuth.js";

const authRouter=express.Router();

authRouter.post("/google",googleAuth);
authRouter.get("/logout",logOut);
authRouter.get("/user",isAuth,getCurrentUser)

export default authRouter