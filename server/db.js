import "dotenv/config";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "./generated/prisma/client.ts";

const adapter = new PrismaBetterSqlite3({ url: process.env.DATABASE_URL });
export const prisma = new PrismaClient({ adapter });

export async function connect() {
  await prisma.$connect();
  console.log("DB connected through prisma");
}

export async function disconnect() {
  await prisma.$disconnect();
}

// SQL text is written by the developer; all user values use ? parameters.
export async function rows(sql, params = [], client = prisma) {
  return await client.$queryRawUnsafe(sql, ...params);
}

export async function run(sql, params = [], client = prisma) {
  return await client.$executeRawUnsafe(sql, ...params);
}
