import { Router } from "express";
import { createOrder, getCredits, login, register, verifyPayment } from "../controllers/userController.js";
import requireAuth from "../middleware/auth.js";

const router = Router();

router.post("/register", register);
router.post("/login", login);
router.get("/credits", requireAuth, getCredits);
router.post("/create-order", requireAuth, createOrder);
router.post("/verify-payment", requireAuth, verifyPayment);

export default router;
