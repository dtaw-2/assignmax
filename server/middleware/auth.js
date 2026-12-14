import "dotenv/config";
import jwt from "jsonwebtoken";
import { prisma } from "../db.js";

// verify the signed token before allowing access to assignment routes
export const authMiddleware = async (req, res, next) => {
  const token = req.cookies?.token;

  if (!token) {
    return res.status(401).json({ error: "Unauthorized. No token provided." });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await prisma.users.findUnique({
      where: { id: decoded.id },
      select: { id: true, username: true, email: true, theme: true }, // keeps the password hash off req.user
    });

    if (!user) {
      return res.status(401).json({ error: "User doesn't exist" });
    }

    req.user = user;
    next();
  } catch (err) {
    return res.status(401).json({ error: "Token failed" });
  }
};
