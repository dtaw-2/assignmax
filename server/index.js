import app from "./app.js";
import { connect, disconnect } from "./db.js";

//connects to database via prisma
connect();

// the vite dev server forwards /api requests to this port (3001)
const PORT = 3001;

const server = app.listen(PORT, () => {
  console.log(`API running on http://localhost:${PORT}`);
});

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
