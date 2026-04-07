import { PrismaClient } from "@prisma/client";
import dotenv from "dotenv";
import path from "path";

dotenv.config({ path: path.resolve(process.cwd(), "packages/database/.env") });

async function main() {
    const prisma = new PrismaClient();
    try {
        console.log("DATABASE_URL:", process.env.DATABASE_URL);
        const users = await prisma.user.findMany();
        const roadmaps = await prisma.roadmap.findMany();
        console.log("Users:", users.length);
        console.log("Roadmaps:", roadmaps.length);
        if (roadmaps.length > 0) {
            console.log("First Roadmap ID:", roadmaps[0].id);
        }
    } catch (e) {
        console.error("Database error:", e);
    } finally {
        await prisma.$disconnect();
    }
}

main();
