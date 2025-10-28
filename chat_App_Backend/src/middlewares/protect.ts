import { Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import User from "../models/User";
import { AuthRequest } from "../types/express";
import { errorResponse } from "../utils/apiResponse";


export const protect = async (
    req: AuthRequest,
    res: Response,
    next: NextFunction
): Promise<any> => {

    const token = req.cookies.token;
    if (!token) {
        return res.status(401).json(errorResponse("Not authorized, no token", "UNAUTHORIZED"));
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET!) as { id: string };

        const user = await User.findOne({ _id: decoded.id }).select("-password");
        // console.log(user);
        if (!user) {
            return res.status(401).json(errorResponse("User not found"));
        }

        req.user = user;
        next(); // ✅ user is now available in req.user
    }
    catch (error) {
        return res.status(401).json(errorResponse("Not authorized, token invalid"));
    }
}