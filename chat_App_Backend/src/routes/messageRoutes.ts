import express from 'express';
import { sendMessage, getMessagesBetweenUsers, markMessagesAsRead } from "../controllers/messageController";
import { protect } from "../middlewares/protect";
import { messageValidation, validateRequest } from "../middlewares/validation";
import { messageLimiter } from "../middlewares/rateLimiter";

const router = express.Router();

router.post("/", protect, messageLimiter, messageValidation, validateRequest, sendMessage);
router.get("/:userId", protect, getMessagesBetweenUsers);
router.put("/mark-read", protect, markMessagesAsRead);

export default router;
