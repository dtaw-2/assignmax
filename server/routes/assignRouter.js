import { Router } from "express";
import { addAssignment, getAssignmentList, getAssignment, updateAssignment } from "../controllers/assignController.js";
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

/*
router.get("/:id", async (req, res) => {
  res.status(200).json(await service.getAssignment(service.parseId(req.params.id), req.user.id));
});


// DELETE removes an assignment
router.delete("/:id", async (req, res) => {
  await service.deleteAssignment(service.parseId(req.params.id), req.user.id);
  res.status(204).end();
});
*/
export default router;
