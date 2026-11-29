import "dotenv/config";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "./generated/prisma/client.ts";

const adapter = new PrismaBetterSqlite3({ url: process.env.DATABASE_URL });

export const prisma = new PrismaClient({ adapter });

const connect = async () => {
  try {
    await prisma.$connect();
    console.log("DB connected through prisma");
  } catch(err) {
    console.error("DB connection error: ", err);
    process.exit(1);
  }
}

const disconnect = async () => {
  await prisma.$disconnect();
}

export { connect, disconnect };
