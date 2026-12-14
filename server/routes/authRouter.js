import { Router } from "express";
import { register, login, logout, updateTheme } from "../controllers/authController.js";
import { authMiddleware } from "../middleware/auth.js";

const router = Router();

/*router.use(authMiddleware);*/
// POST /api/register
router.post("/register", register);
// POST /api/login
router.post("/login", login);
// POST /api/logout
router.post("/logout", logout);
// PATCH /api/updateTheme
router.patch("/updateTheme", authMiddleware, updateTheme);

router.get("/getUserInfo", authMiddleware, (req, res) => {
  const { id, username, email, theme } = req.user;
  res.json({id, username, email, theme});
});

export default router;
