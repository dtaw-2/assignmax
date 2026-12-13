import { Router } from "express";
import { addFolder, getFolderList, getFolder, updateFolder, deleteFolder, addFolderItems, getFolderItems, getAssignmentFolder} from "../controllers/folderController.js";
import { authMiddleware } from "../middleware/auth.js";
const router = Router();

// POST creates a folder
router.post("/addFolder", authMiddleware, addFolder);

// GET all folders belonging to the signed-in user
router.get("/getFolderList", authMiddleware, getFolderList);

// GET one folder
router.get("/getFolder/:id", authMiddleware, getFolder);

// PATCH changes only the supplied fields
router.patch("/updateFolder/:id", authMiddleware, updateFolder);

// DELETE removes a folder
router.delete("/deleteFolder/:id", deleteFolder);

// POST addes an assignment to a folder
router.post("/addFolderItems", authMiddleware, addFolderItems);

// GET all folder items that belong to the signed-in user
router.get("/getFolderItems", authMiddleware, getFolderItems);

// GET all assignments that belong to folder from the signed-in user
router.get("/getAssignmentFolder", authMiddleware, getAssignmentFolder);

export default router;
