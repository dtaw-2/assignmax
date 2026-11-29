import express from "express";
import assignmentRoutes from "./routes/assignments.js";
import authRouter from "./routes/authRouter.js";
import { notFoundHandler, errorHandler } from "./middleware/errorHandler.js";
import { config } from "dotenv";
import { connect, disconnect } from "./db.js";

config();

//connects to database via prisma
connect();

// this is where we build the express app, but index.js is where it actually starts listening on a port
const app = express();

app.use(express.json()); // reads json response bodies and puts them in req.body

// API routes
app.use("/api/assignments", assignmentRoutes);
app.use("/auth", authRouter);

app.use(notFoundHandler); // catches any url that no route matched
app.use(errorHandler); // catches errors and turns them into json

//all of these below will shutdown the server and end connection with database without having any memory leaks

//unhandled promise rejection
process.on("unhandledRejection", (err) => {
  console.error("Unhandled Rejection: ", err);
  server.close(async () => {
    await disconnect();
    process.exit(1);
  })
});

//uncaught exceptions
process.on("uncaughtException", async (err) => {
  console.error("Uncaught Exception: ", err);
  await disconnect();
  process.exit(1);
});

//shutdown
process.on("SIGTERM", async () => {
  console.log("Shutting down server...");
  server.close(async () => {
    await disconnect();
    process.exit(0);
  })
});

export default app;
