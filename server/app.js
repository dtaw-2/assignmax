import express from "express";
import assignRouter from "./routes/assignRouter.js";
import authRouter from "./routes/authRouter.js";
import folderRouter from "./routes/folderRouter.js";
import { notFoundHandler, errorHandler } from "./middleware/errorHandler.js";
import { config } from "dotenv";
import cookieParser from "cookie-parser";

config();


// this is where we build the express app, but index.js is where it actually starts listening on a port
const app = express();

app.use(express.json()); // reads json response bodies and puts them in req.body

app.use(cookieParser());
// API routes
app.use("/api", authRouter);
app.use("/api", assignRouter);
app.use("/api", folderRouter);

app.use(notFoundHandler); // catches any url that no route matched
app.use(errorHandler); // catches errors and turns them into json

export default app;
