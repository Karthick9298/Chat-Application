import mongoose, { Schema, Document, Model } from "mongoose";
import { IUser } from "../types/user";

// Extend Document with IUser and specify _id as string
export interface IUserDocument extends IUser, Document<string> {}

const userSchema = new Schema<IUserDocument>(
  {
    _id: { type: String, required: true, unique: true },
    username: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    phoneNo:{type:Number,required:true},
    bio:{type:String,required:true}
  },
  {
    timestamps: true,
    _id: false, // Since you provide your own _id
  }
);

const User: Model<IUserDocument> = mongoose.model<IUserDocument>("User", userSchema);
export default User;
