import { prisma } from "../db.js";
import bcrypt from "bcryptjs";
import { generateToken } from "../utils/generateToken.js";

export const register = async (req, res) => {
  const { username, email, password } = req.body ?? {};
  if (typeof username !== "string" || !username.trim() ||
      typeof email !== "string" || !email.includes("@") ||
      typeof password !== "string" || password.length < 8 || Buffer.byteLength(password) > 72) {
    return res.status(400).json({ error: "Username, email and a password of at least 8 characters are required" });
  }
  // hash the password before saving it; never return the password
  const hashPwd = await bcrypt.hash(password, 10);
  try {
    const user = await prisma.users.create({ data: {
      username: username.trim(), email: email.trim().toLowerCase(), password: hashPwd
    }});
    const token = generateToken(user.id, user.username, user.email, res);
    res.status(201).json({ success: "User has been created", token });
  } catch (err) {
    if (err.code === "P2002") return res.status(409).json({ error: "Username or email already exists" });
    throw err;
  }
};

export const login = async (req, res) => {
  const { username, password } = req.body ?? {};
  if (typeof username !== "string" || typeof password !== "string") {
    return res.status(400).json({ error: "Username and password are required" });
  }
  const user = await prisma.users.findUnique({ where: { username: username.trim() } });
  if (!user || !await bcrypt.compare(password, user.password)) {
    return res.status(401).json({ error: "Invalid username or password" });
  }
  const token = generateToken(user.id, user.username, user.email, res);
  res.status(200).json({ success: "User has been successfully authenticated", token });
};

export const logout = async (req, res) => {
  res.clearCookie("token", { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/" });
  res.status(200).json({ success: "You have been logged out" });
};
