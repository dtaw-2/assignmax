import "dotenv/config";
import app from "./app.js";
import { connect, disconnect } from "./db.js";

if (!process.env.JWT_SECRET || !process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL and JWT_SECRET must be configured in .env");
}
await connect();
const port = Number(process.env.PORT ?? 3001);
const server = app.listen(port, () => {
  console.log(`API running on http://localhost:${server.address().port}`);
});

function shutdown() {
  server.close(async () => {
    await disconnect();
    process.exit(0);
  });
}
process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
