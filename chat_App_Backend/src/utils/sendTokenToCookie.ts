import { Response } from "express";

export const sendTokenAsCookie = (res: Response, token: string) => {
  res.cookie("token", token, {
    httpOnly: true,   
    secure: false, // true if using HTTPS
    // sameSite: "strict",
    sameSite:"lax",
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
  });
};