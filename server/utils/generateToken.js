import "dotenv/config";
import jwt from "jsonwebtoken";

export function generateToken(id, username, email, res) {
  const token = jwt.sign({ id, username, email }, process.env.JWT_SECRET, {
    algorithm: "HS256", expiresIn: "7d"
  });
  res.cookie("token", token, {
    httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production",
    maxAge: 7 * 24 * 60 * 60 * 1000, path: "/"
  });
  return token;
}
