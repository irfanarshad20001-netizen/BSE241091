import jwt from "jsonwebtoken";

export default function requireAuth(request, response, next) {
  const authorization = request.get("authorization") || "";
  const [scheme, token] = authorization.split(" ");
  if (scheme !== "Bearer" || !token) {
    return response.status(401).json({ success: false, message: "Please log in to continue." });
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    if (typeof payload !== "object" || typeof payload.id !== "string") {
      return response.status(401).json({ success: false, message: "Your session is invalid. Please log in again." });
    }
    request.userId = payload.id;
    return next();
  } catch {
    return response.status(401).json({ success: false, message: "Your session has expired. Please log in again." });
  }
}
