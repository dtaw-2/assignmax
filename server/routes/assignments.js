import { Router } from "express";
import * as service from "../services/assignmentService.js";
const router = Router();

// GET all assignments belonging to the signed-in user
router.get("/", async (req, res) => {
  res.status(200).json(await service.listAssignments(req.query.status, req.user.id));
});

// GET one assignment
router.get("/:id", async (req, res) => {
  res.status(200).json(await service.getAssignment(service.parseId(req.params.id), req.user.id));
});

// POST creates an assignment
router.post("/", async (req, res) => {
  res.status(201).json(await service.createAssignment(req.body, req.user.id));
});

// PATCH changes only the supplied fields
router.patch("/:id", async (req, res) => {
  res.status(200).json(await service.updateAssignment(service.parseId(req.params.id), req.body, req.user.id));
});

// DELETE removes an assignment
router.delete("/:id", async (req, res) => {
  await service.deleteAssignment(service.parseId(req.params.id), req.user.id);
  res.status(204).end();
});

export default router;
