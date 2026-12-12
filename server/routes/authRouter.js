import { Router } from "express";
import { register, login, logout } from "../controllers/authController.js";
import { authMiddleware } from "../middleware/auth.js";

const router = Router();

/*router.use(authMiddleware);*/
// POST /api/register
router.post("/register", register);
// POST /api/login
router.post("/login", login);
// POST /api/logout
router.post("/logout", logout);

router.get("/getUserInfo", authMiddleware, (req, res) => {
  const { id, username, email } = req.user;
  res.json({id, username, email});
});

export default router;
