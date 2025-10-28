import { Response } from "express";
import { AuthRequest } from "../types/express"; // Assuming this is your custom AuthRequest
import { successResponse, errorResponse } from "../utils/apiResponse";
import User from "../models/User";

export const getMe = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json(errorResponse("Unauthorized"));
      return;
    }

    res.status(200).json(
      successResponse("User fetched successfully", {
        user: {
          _id: req.user._id,
          username: req.user.username,
          email: req.user.email,
        },
      })
    );
  } catch (err) {
    res.status(500).json(errorResponse("Server error"));
  }
};


export const getAllUsers = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const users = await User.find({});
    if (!users) {
      res.status(401).json(errorResponse("Could not find users"));
      return;
    }
    res.status(200).json(successResponse("Users fetched succefully ",
      {
        users: users.map(user => ({
          _id: user._id,
          username: user.username,
          email: user.email
        }))
      }));
  }
  catch (err) {
    res.status(500).json(errorResponse("Server error"));
  }
}

