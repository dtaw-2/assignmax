import "dotenv/config";
import jwt from "jsonwebtoken";

// verify the signed token before allowing access to assignment routes
export function requireAuth(req, res, next) {
  let token;
  try {
    const authorization = req.get("authorization");
    if (authorization) {
      const match = /^Bearer (\S+)$/i.exec(authorization);
      if (!match) return res.status(401).json({ error: "Authentication required" });
      token = match[1];
    } else {
      const cookie = (req.headers.cookie || "").split(";")
        .map(value => value.trim()).find(value => value.startsWith("token="));
      if (cookie) token = decodeURIComponent(cookie.slice(6));
    }
    if (!token) return res.status(401).json({ error: "Authentication required" });
    const user = jwt.verify(token, process.env.JWT_SECRET, { algorithms: ["HS256"] });
    if (!Number.isSafeInteger(user.id) || user.id <= 0) throw new Error("Invalid user");
    req.user = { id: user.id };
    next();
  } catch {
    return res.status(401).json({ error: "Invalid or expired token" });
  }
}
