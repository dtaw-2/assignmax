import "dotenv/config";
import { PrismClient } from "@prisma/client";

const prisma = new PrismaClient({
  log: process.env.NODE_ENV === "development" ? ["query", "error", "warn"] : ["error"],
});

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

export { prisma, connect, disconnect };
