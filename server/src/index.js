import "dotenv/config";
import cors from "cors";
import express from "express";
import mongoose from "mongoose";
import imageRoutes from "./routes/imageRoutes.js";
import userRoutes from "./routes/userRoutes.js";

const requiredEnvironment = ["MONGODB_URI", "JWT_SECRET"];
const missingEnvironment = requiredEnvironment.filter((key) => !process.env[key]);
if (missingEnvironment.length) {
  throw new Error(`Missing required environment variables: ${missingEnvironment.join(", ")}`);
}
if (process.env.JWT_SECRET.length < 32) {
  throw new Error("JWT_SECRET must be at least 32 characters long.");
}

const app = express();
app.disable("x-powered-by");
app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json({ limit: "16kb" }));

app.get("/api/health", (_request, response) => response.json({ success: true, status: "ok" }));
app.use("/api/user", userRoutes);
app.use("/api/image", imageRoutes);

app.use((request, response) => {
  response.status(404).json({ success: false, message: `Route not found: ${request.method} ${request.path}` });
});

app.use((error, _request, response, _next) => {
  console.error(error);
  const status = error.status >= 400 && error.status < 500 ? error.status : 500;
  response.status(status).json({
    success: false,
    message: status === 400 ? "The request is invalid." : status === 413 ? "The request is too large." : "An unexpected server error occurred.",
  });
});

const port = Number(process.env.PORT) || 4000;
await mongoose.connect(process.env.MONGODB_URI);
app.listen(port, () => console.log(`Imagify API listening on http://localhost:${port}`));
