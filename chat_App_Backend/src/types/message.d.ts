import mongoose from "mongoose";

export interface IMessage extends Document {
  sender: string;
  receiver: string;
  content: string;
  timestamp: Date;
  isRead: boolean;
  readAt: Date | null;
}
