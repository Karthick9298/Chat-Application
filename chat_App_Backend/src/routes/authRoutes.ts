import express, { Request, Response } from "express";
import { registerUser, loginUser,logoutUser } from "../controllers/authController";
import { registerValidation, loginValidation, validateRequest } from "../middlewares/validation";
import { authLimiter } from "../middlewares/rateLimiter";

const router = express.Router();

router.post("/register", authLimiter, registerValidation, validateRequest, registerUser);
router.post("/login", authLimiter, loginValidation, validateRequest, loginUser);
router.post("/logout", logoutUser);

export default router;
