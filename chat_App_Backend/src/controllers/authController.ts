import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import User, { IUserDocument } from "../models/User";
import generateToken from "../utils/generateToken";
import { successResponse, errorResponse } from "../utils/apiResponse";
import { v4 as uuidv4 } from "uuid";
import { IUser } from "../types/user";
import { sendTokenAsCookie } from "../utils/sendTokenToCookie";

// @Post api/auth/register
export const registerUser = async (
  req: Request,
  res: Response
): Promise<any> => {
  try {
    const { username, email, password, phoneNo, bio} = req.body;

    console.log(username, " ", email, " ", password);

    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res
        .status(400)
        .json(errorResponse("Email already registered", "DUPLICATE_EMAIL"));
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user: IUserDocument = await User.create({
      _id: uuidv4(),
      username,
      email,
      password: hashedPassword,
      phoneNo,
      bio
    });

    const token = generateToken(user._id);
    sendTokenAsCookie(res, token); // Set as cookie


    return res.status(200).json(
      successResponse("User registered successfully", {
        user: {
          _id: user._id,
          username: user.username,
          email: user.email,
        },
        token,
      })
    );
  } catch (err) {
    return res
      .status(500)
      .json(errorResponse("Registration failed", err instanceof Error ? err.message : err));
  }
};


export const loginUser = async (
  req: Request,
  res: Response
): Promise<any>  => {
  try {

    const { email, password } = req.body;

    const user = (await User.findOne({ email })) as IUserDocument | null;

    // console.log(user);

    if (!user) {
      return res.status(400).json(errorResponse("Invalid credentials"));
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json(errorResponse("Invalid credentials"));
    }

    const token = generateToken(user._id);
    sendTokenAsCookie(res, token); // Set token in cookie

    return res.status(200).json(
      successResponse("Login successful", {
        userId: user._id,
        username: user.username,
        email: user.email,
        token,
      })
    );
  } catch (err) {
    return res.status(500).json(errorResponse("Server error", err));
  }
};


export const logoutUser = async (
  req: Request,
  res: Response
): Promise<any> => {
  try {
    res.clearCookie("token"); // Clear the token cookie
    return res.status(200).json(successResponse("Logout successful"));
  } catch (err) {
    return res.status(500).json(errorResponse("Server error", err));
  }
};