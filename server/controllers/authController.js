import { prisma } from "../db.js"
import bcrypt from "bcryptjs"
import { generateToken } from "../utils/generateToken.js";

export const register = async (req, res) => {
  const { username, email, password } = req.body;

  // checking to see if username or password exists
   if (typeof username !== "string" || !username.trim() ||
       typeof email !== "string" || !email.includes("@") ||
       typeof password !== "string" || password.length < 8 || Buffer.byteLength(password) > 72) {
     return res.status(400).json({ error: "Username, email and a password of at least 8 characters are required" });
   }

  // password hash
  const salt = await bcrypt.genSalt(10);
  const hashPwd = await bcrypt.hash(password, salt);

  const user = await prisma.users.create({
    data: {
          username: username.trim(), email: email.trim().toLowerCase(), password: hashPwd
        },
  });
  const token = generateToken(user.id, user.username, user.email, res);

  res.status(201).json({success: "User has been created", token})
}

export const login = async (req, res) => {
  const { username, password } = req.body;

  if (typeof username !== "string" || typeof password !== "string") {
     return res.status(400).json({ error: "Username and password are required" });
  }

  //check if the user exists
  const user = await prisma.users.findUnique({
    where: { username: username },
  });

  // check to if the passsword is valid
  const checkPwd = await bcrypt.compare(password, user.pwd);

  if (!user || !checkPwd) {
      return res.status(401).json({ error: "Invalid username or password" });
  }

  // JWT token
  const token = generateToken(user.id, user.username, user.email, res);
  res.status(201).json({success: "User has been succesfully authenticated", token})
}

export const logout = async (req, res) => {
  // deletes token when use is logs out
  res.cookie("token", "", {
    httpOnly: true,
    expires: new Date(0)
  })
  res.status(201).json({success: "You have been logged out"})
}
