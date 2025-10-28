import express from 'express';
import { sendMessage, getMessagesBetweenUsers } from "../controllers/messageController";
import { protect } from "../middlewares/protect";

const router = express.Router();

router.post("/", protect, sendMessage);
router.get("/:userId", protect, getMessagesBetweenUsers);

export default router;
