import "dotenv/config";
import express from "express";
import assignmentRoutes from "./routes/assignments.js";
import authRouter from "./routes/authRouter.js";
import { requireAuth } from "./middleware/auth.js";
import { notFoundHandler, errorHandler } from "./middleware/errorHandler.js";

// build the Express app; index.js starts listening
const app = express();
app.use(express.json());

// authentication routes, including compatibility with the /api prefix
app.use("/auth", authRouter);
app.use("/api/auth", authRouter);
app.use("/api", authRouter);

// all five assignment routes require a valid token
app.use("/api/assignments", requireAuth, assignmentRoutes);
app.use(notFoundHandler);
app.use(errorHandler);
export default app;
