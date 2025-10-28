import express from "express";
import { getMe , getAllUsers} from "../controllers/userController";
import { protect } from "../middlewares/protect";

const router = express.Router();

router.get("/",protect,getAllUsers);
router.get("/me", protect, getMe); // ✅ Protected route

export default router;
