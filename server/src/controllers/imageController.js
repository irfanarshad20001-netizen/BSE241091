import User from "../models/User.js";

export async function generateImage(request, response) {
  const prompt = typeof request.body.prompt === "string" ? request.body.prompt.trim() : "";
  if (prompt.length < 3 || prompt.length > 1000) {
    return response.status(400).json({ success: false, message: "Prompt must be between 3 and 1000 characters." });
  }
  if (!process.env.CLIPDROP_API_KEY) {
    return response.status(503).json({ success: false, message: "Image generation is not configured yet." });
  }

  const reservedUser = await User.findOneAndUpdate(
    { _id: request.userId, creditBalance: { $gte: 1 } },
    { $inc: { creditBalance: -1 } },
    { new: true },
  );
  if (!reservedUser) {
    const userExists = await User.exists({ _id: request.userId });
    return response.status(userExists ? 402 : 404).json({
      success: false,
      message: userExists ? "No credits left. Choose a plan to keep creating." : "Account not found.",
    });
  }

  try {
    const formData = new FormData();
    formData.append("prompt_text", prompt);
    const providerResponse = await fetch("https://clipdrop-api.co/text-to-image/v1", {
      method: "POST",
      headers: { "x-api-key": process.env.CLIPDROP_API_KEY },
      body: formData,
      signal: AbortSignal.timeout(45_000),
    });
    if (!providerResponse.ok) {
      console.error("Clipdrop image request failed:", providerResponse.status);
      throw new Error("The image service could not complete this request. Please try again.");
    }

    const imageBytes = Buffer.from(await providerResponse.arrayBuffer());
    if (!imageBytes.length || imageBytes.length > 20 * 1024 * 1024) {
      throw new Error("The image service returned an invalid image. Please try again.");
    }
    const contentType = providerResponse.headers.get("content-type") || "image/png";
    if (!contentType.startsWith("image/")) {
      throw new Error("The image service returned an invalid image. Please try again.");
    }
    return response.json({
      success: true,
      image: `data:${contentType};base64,${imageBytes.toString("base64")}`,
      credits: reservedUser.creditBalance,
    });
  } catch (error) {
    await User.updateOne({ _id: request.userId }, { $inc: { creditBalance: 1 } });
    throw error;
  }
}
