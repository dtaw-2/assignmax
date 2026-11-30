import "dotenv/config";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

// only reset an explicitly recognized local database, never an external database
if (!["file:./assignmax-m3.db", "file:./test.db"].includes(process.env.DATABASE_URL)) {
  throw new Error("Reset refused: not a recognized local database");
}
if (!process.argv.includes("--confirm")) {
  console.error("This deletes local database data. Run npm run db:reset -- --confirm to proceed.");
  process.exit(1);
}
const cli = fileURLToPath(new URL("../node_modules/prisma/build/index.js", import.meta.url));
const result = spawnSync(process.execPath, [cli, "migrate", "reset", "--force", "--config", "prisma7.config.ts"], { stdio: "inherit" });
process.exit(result.status ?? 1);
