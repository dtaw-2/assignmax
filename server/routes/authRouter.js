import { Router } from "express";
import * as service from "../services/assignmentService.js";
import { register } from "../controllers/authController.js";

const router = Router();

// POST /auth/register
router.post("/register", register);
// POST /auth/login
router.post("/login", login);
// POST /auth/logout
router.post("/logout", logout);

export default router;
