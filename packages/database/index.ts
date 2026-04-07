import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import pg from "pg";
import "dotenv/config";

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL }) as any;
const adapter = new PrismaPg(pool);

export * from "@prisma/client";

export const prisma = new PrismaClient({ adapter });
