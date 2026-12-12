import { Router } from "express";
import { addAssignment, getAssignmentList, getAssignment, updateAssignment, deleteAssignment } from "../controllers/assignController.js";
import { authMiddleware } from "../middleware/auth.js";
const router = Router();

// POST creates an assignment
router.post("/addAssignment", authMiddleware, addAssignment);

// GET all assignments belonging to the signed-in user
router.get("/getAssignmentList", authMiddleware, getAssignmentList);

// GET one assignment
router.get("/getAssignment/:id", authMiddleware, getAssignment);

// PATCH changes only the supplied fields
router.patch("/updateAssignment/:id", authMiddleware, updateAssignment);

// DELETE removes an assignment
router.delete("/deleteAssignment/:id", deleteAssignment);

export default router;
