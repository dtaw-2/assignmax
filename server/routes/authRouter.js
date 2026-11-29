import { Router } from "express";
import * as service from "../services/assignmentService.js";
import { register } from "../controllers/authController.js";

const router = Router();

// POST /api/register
router.post("/register", register);
// POST /api/login
router.post("/login", login);
// POST /api/logout
router.post("/logout", logout);

export default router;
