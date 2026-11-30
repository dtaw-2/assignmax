import { test, expect } from "vitest";
import { spawn, spawnSync } from "node:child_process";
import { randomUUID } from "node:crypto";
import { once } from "node:events";
import { fileURLToPath } from "node:url";

// Dedicated database; tests never use the development database.
const env = { ...process.env, NODE_ENV: "test", DATABASE_URL: "file:./test.db",
  JWT_SECRET: randomUUID() + randomUUID(), PORT: "0" };
const cli = fileURLToPath(new URL("../node_modules/prisma/build/index.js", import.meta.url));
const root = fileURLToPath(new URL("../", import.meta.url));
let child;

async function start() {
  child = spawn(process.execPath, ["--import", "tsx", "index.js"], { cwd: root, env });
  return await new Promise((resolve, reject) => {
    let output = "";
    const timer = setTimeout(() => reject(new Error("Server startup timed out: " + output)), 25000);
    const onData = data => {
      output += data.toString();
      const match = /API running on http:\/\/localhost:(\d+)/.exec(output);
      if (match) { clearTimeout(timer); resolve("http://127.0.0.1:" + match[1]); }
    };
    child.stdout.on("data", onData);
    child.stderr.on("data", onData);
    child.once("error", err => { clearTimeout(timer); reject(err); });
    child.once("exit", code => { clearTimeout(timer); reject(new Error("Server exited " + code + ": " + output)); });
  });
}
async function stop() {
  if (child && child.exitCode === null && child.signalCode === null) {
    const exited = once(child, "exit");
    child.kill();
    await exited;
  }
}

async function request(base, method, path, body, token) {
  const headers = {};
  if (body !== undefined) headers["Content-Type"] = "application/json";
  if (token) headers.Authorization = "Bearer " + token;
  const res = await fetch(base + path, { method, headers,
    body: body === undefined ? undefined : JSON.stringify(body), signal: AbortSignal.timeout(15000) });
  const text = await res.text();
  return { status: res.status, data: text ? JSON.parse(text) : null };
}

test("JWT, CRUD, validation, ownership and persistence after server restart", async () => {
  const migrate = spawnSync(process.execPath, [cli, "migrate", "deploy", "--config", "prisma7.config.ts"],
    { cwd: root, env, encoding: "utf8", timeout: 30000 });
  if (migrate.status !== 0) throw new Error(migrate.stdout + "\n" + migrate.stderr);
  const suffix = randomUUID();
  const path = "/api/assignments";
  const account = { username: "owner-" + suffix, email: suffix + "@example.com", password: "DemoPassword123!" };
  const other = { username: "other-" + suffix, email: "other-" + suffix + "@example.com", password: account.password };
  try {
    let base = await start();
    expect((await request(base, "GET", path)).status).toBe(401);
    expect((await request(base, "GET", path, undefined, "invalid-token")).status).toBe(401);
    const registered = await request(base, "POST", "/auth/register", account);
    expect(registered.status).toBe(201);
    expect((await request(base, "POST", "/auth/login", { username: account.username, password: "wrong" })).status).toBe(401);
    const login = await request(base, "POST", "/auth/login", account);
    expect(login.status).toBe(200);
    const token = login.data.token;
    const second = await request(base, "POST", "/auth/register", other);
    expect(second.status).toBe(201);
    const otherToken = second.data.token;
    console.log("PASS: registration 201, login 200, missing/invalid JWT 401");

    expect((await request(base, "POST", path, { name: "Incomplete" }, token)).status).toBe(400);
    const created = await request(base, "POST", path, { name: "Database lab", course: "CSC3050", dueDate: "2027-01-15" }, token);
    expect(created.status).toBe(201);
    const id = created.data.id;
    expect(created.data.dueDate).toBe("2027-01-15");
    expect((await request(base, "GET", path, undefined, token)).data).toHaveLength(1);
    expect((await request(base, "GET", path, undefined, otherToken)).data).toHaveLength(0);
    expect((await request(base, "GET", path + "/" + id, undefined, token)).status).toBe(200);
    expect((await request(base, "GET", path + "/" + id, undefined, otherToken)).status).toBe(403);
    expect((await request(base, "PATCH", path + "/" + id, { completed: true }, otherToken)).status).toBe(403);
    expect((await request(base, "DELETE", path + "/" + id, undefined, otherToken)).status).toBe(403);
    const updated = await request(base, "PATCH", path + "/" + id, { completed: true }, token);
    expect(updated.status).toBe(200);
    expect(updated.data.completed).toBe(true);
    expect((await request(base, "GET", path + "?status=completed", undefined, token)).data).toHaveLength(1);
    console.log("PASS: create, list, get, update, validation and cross-user 403");

    await stop();
    base = await start();
    const persisted = await request(base, "GET", path + "/" + id, undefined, token);
    expect(persisted.status).toBe(200);
    expect(persisted.data.name).toBe("Database lab");
    expect(persisted.data.completed).toBe(true);
    expect((await request(base, "DELETE", path + "/" + id, undefined, token)).status).toBe(204);
    expect((await request(base, "GET", path + "/" + id, undefined, token)).status).toBe(404);
    console.log("PASS: data survived a real server restart; delete 204; missing record 404");
  } finally { await stop(); }
}, 120000);
