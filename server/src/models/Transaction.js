import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    planId: { type: String, required: true },
    razorpayOrderId: { type: String, required: true, unique: true },
    razorpayPaymentId: { type: String, default: null },
    credits: { type: Number, required: true, min: 1 },
    amount: { type: Number, required: true, min: 1 },
    status: { type: String, enum: ["pending", "paid"], default: "pending" },
  },
  { timestamps: true },
);

export default mongoose.model("Transaction", transactionSchema);
