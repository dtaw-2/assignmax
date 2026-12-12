import "dotenv/config";
import jwt from "jsonwebtoken";

export const generateToken = (id, username, email, theme, res) => {
  const payload = { id: id, username: username, email: email, theme: theme };
  const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || "7d" });

  // create a cookie thats stores JWT token, we are using cookies instead of storing in localstorage because its more safe
  res.cookie("token", token, {
    // so javascript attacks don't work
    httpOnly: true,
    // will only work if node environment is set to production
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    // how long the cookie will last in this case it's 7 days
    maxAge: (1000 * 60 * 60 * 24) * 7,
  })
  return token;
}
