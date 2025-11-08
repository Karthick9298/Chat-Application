import { Request, Response } from "express";
import Message from "../models/Message";
import { AuthRequest } from "../types/express";
import { successResponse, errorResponse } from "../utils/apiResponse";


export const sendMessage = async (req: AuthRequest, res: Response) : Promise<any>=> {
  const { receiverId, content } = req.body;

  try {
    if (!req.user) return res.status(401).json(errorResponse("Unauthorized"));

    const message = await Message.create({
      sender: req.user._id,
      receiver: receiverId,
      content,
    });

    return res.status(201).json(successResponse("Message sent", { message }));
  } catch (err) {
    return res
      .status(500)
      .json(errorResponse("Message sending failed", err instanceof Error ? err.message : err));
  }
};


// GET /api/messages/:userId
export const getMessagesBetweenUsers = async (
  req: AuthRequest,
  res: Response
) :Promise<any> => {
  const { userId } = req.params;

  try {
    if (!req.user) return res.status(401).json(errorResponse("Unauthorized"));

    const messages = await Message.find({
      $or: [
        { sender: req.user._id, receiver: userId },
        { sender: userId, receiver: req.user._id },
      ],
    }).sort({ createdAt: 1 }); // Oldest first

    return res
      .status(200)
      .json(successResponse("Messages fetched successfully", { messages }));
  } catch (err) {
    return res
      .status(500)
      .json(errorResponse("Fetching messages failed", err instanceof Error ? err.message : err));
  }
};

// PUT /api/messages/mark-read
export const markMessagesAsRead = async (
  req: AuthRequest,
  res: Response
): Promise<any> => {
  const { senderId } = req.body;

  try {
    if (!req.user) return res.status(401).json(errorResponse("Unauthorized"));

    // Mark all messages from senderId to current user as read
    const result = await Message.updateMany(
      {
        sender: senderId,
        receiver: req.user._id,
        isRead: false,
      },
      {
        $set: {
          isRead: true,
          readAt: new Date(),
        },
      }
    );

    return res.status(200).json(
      successResponse("Messages marked as read", {
        modifiedCount: result.modifiedCount,
      })
    );
  } catch (err) {
    return res
      .status(500)
      .json(errorResponse("Marking messages as read failed", err instanceof Error ? err.message : err));
  }
};

