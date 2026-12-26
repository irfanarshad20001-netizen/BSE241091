import { Router } from "express";
import { generateImage } from "../controllers/imageController.js";
import requireAuth from "../middleware/auth.js";

const router = Router();

router.post("/generate", requireAuth, generateImage);

export default router;
