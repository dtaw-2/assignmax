import { prisma } from "../db.js"
import bcrypt from "bcryptjs"
import { generateToken } from "../utils/generateToken.js";

export const register = async (req, res) => {
  const { username, email, password } = req.body;

  // checking to see if username or password exists
  const checkUsername = await prisma.users.findUnique({
    where: { username: username },
  })
  if (checkUsername) {
    return res.status(406).json({ error: "User already has this username" })
  }
  const checkEmaill = await prisma.users.findUnique({
    where: { email: email },
  })
  if (checkEmaill) {
    return res.status(406).json({ error: "User already has this e-mail" })
  }

  // password hash
  const salt = await bcrypt.genSalt(10);
  const hashPwd = await bcrypt.hash(password, salt);

  const user = await prisma.users.create({
    data: {
      username,
      email,
      password: hashPwd,
    },
  });
  const token = generateToken(user.id, user.username, user.email, res);

  res.status(201).json({success: "User has been created", token})
}

export const login = async (req, res) => {
  const { username, password } = req.body;

  //check if the user exists
  const user = await prisma.users.findUnique({
    where: { username: username },
  });

  if (!user) {
    return res.status(404).json({error: "Invalid username or password"})
  }

  // check to if the passsword is valid
  const checkPwd = await bcrypt.compare(password, user.pwd);

  if (!checkPwd) {
    return res.status(404).json({error: "Invalid username or password"})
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
