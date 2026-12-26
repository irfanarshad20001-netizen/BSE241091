import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 70 },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true, maxlength: 254 },
    password: { type: String, required: true, select: false },
    creditBalance: { type: Number, default: 5, min: 0 },
  },
  { timestamps: true },
);

export default mongoose.model("User", userSchema);
