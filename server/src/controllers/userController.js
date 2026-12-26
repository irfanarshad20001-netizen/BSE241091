import crypto from "node:crypto";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import Razorpay from "razorpay";
import User from "../models/User.js";
import Transaction from "../models/Transaction.js";
import { PLANS } from "../config/plans.js";

function publicUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    credits: user.creditBalance,
  };
}

function createToken(userId) {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: "7d" });
}

export async function register(request, response) {
  const { name, email, password } = request.body;
  if (typeof name !== "string" || name.trim().length < 2 || name.trim().length > 70) {
    return response.status(400).json({ success: false, message: "Enter a name between 2 and 70 characters." });
  }
  if (typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    return response.status(400).json({ success: false, message: "Enter a valid email address." });
  }
  if (typeof password !== "string" || password.length < 8 || password.length > 128) {
    return response.status(400).json({ success: false, message: "Password must be between 8 and 128 characters." });
  }

  try {
    const normalizedEmail = email.trim().toLowerCase();
    if (await User.exists({ email: normalizedEmail })) {
      return response.status(409).json({ success: false, message: "An account with this email already exists." });
    }
    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password: await bcrypt.hash(password, 12),
    });
    return response.status(201).json({ success: true, token: createToken(user.id), user: publicUser(user) });
  } catch (error) {
    if (error.code === 11000) {
      return response.status(409).json({ success: false, message: "An account with this email already exists." });
    }
    throw error;
  }
}

export async function login(request, response) {
  const { email, password } = request.body;
  if (typeof email !== "string" || typeof password !== "string") {
    return response.status(400).json({ success: false, message: "Enter your email and password." });
  }
  const user = await User.findOne({ email: email.trim().toLowerCase() }).select("+password");
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return response.status(401).json({ success: false, message: "Email or password is incorrect." });
  }
  return response.json({ success: true, token: createToken(user.id), user: publicUser(user) });
}

export async function getCredits(request, response) {
  const user = await User.findById(request.userId);
  if (!user) return response.status(404).json({ success: false, message: "Account not found." });
  return response.json({ success: true, credits: user.creditBalance, user: publicUser(user) });
}

export async function createOrder(request, response) {
  const plan = PLANS[request.body.planId];
  if (!plan) return response.status(400).json({ success: false, message: "Choose a valid credit plan." });
  if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
    return response.status(503).json({ success: false, message: "Payments are not configured yet." });
  }

  const gateway = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
  });
  const order = await gateway.orders.create({
    amount: plan.amount,
    currency: process.env.RAZORPAY_CURRENCY || "INR",
    receipt: `imagify_${request.userId}_${crypto.randomUUID()}`,
    notes: { userId: request.userId, planId: request.body.planId },
  });
  await Transaction.create({
    userId: request.userId,
    planId: request.body.planId,
    razorpayOrderId: order.id,
    credits: plan.credits,
    amount: plan.amount,
  });
  return response.status(201).json({
    success: true,
    orderId: order.id,
    amount: order.amount,
    currency: order.currency,
    keyId: process.env.RAZORPAY_KEY_ID,
  });
}

export async function verifyPayment(request, response) {
  const { razorpay_order_id: orderId, razorpay_payment_id: paymentId, razorpay_signature: signature } = request.body;
  if (![orderId, paymentId, signature].every((value) => typeof value === "string" && value.length > 0)) {
    return response.status(400).json({ success: false, message: "Payment details are incomplete." });
  }

  const transaction = await Transaction.findOne({ razorpayOrderId: orderId, userId: request.userId });
  if (!transaction) return response.status(404).json({ success: false, message: "Payment order was not found." });
  if (transaction.status === "paid") {
    return response.status(409).json({ success: false, message: "This payment has already been verified." });
  }

  const expected = crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
    .update(`${orderId}|${paymentId}`)
    .digest();
  if (!/^[a-f\d]{64}$/i.test(signature)) {
    return response.status(400).json({ success: false, message: "Payment signature is invalid." });
  }
  const received = Buffer.from(signature, "hex");
  if (received.length !== expected.length || !crypto.timingSafeEqual(received, expected)) {
    return response.status(400).json({ success: false, message: "Payment signature is invalid." });
  }

  const updated = await Transaction.findOneAndUpdate(
    { _id: transaction.id, status: "pending" },
    { $set: { status: "paid", razorpayPaymentId: paymentId } },
    { new: true },
  );
  if (!updated) return response.status(409).json({ success: false, message: "This payment has already been verified." });

  const user = await User.findByIdAndUpdate(request.userId, { $inc: { creditBalance: transaction.credits } }, { new: true });
  if (!user) throw new Error("Payment was verified, but the account was not found to apply credits.");
  return response.json({ success: true, message: "Credits added.", credits: user.creditBalance });
}
