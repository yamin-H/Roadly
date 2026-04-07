import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { prisma } from "@repo/database";

// Load environment variables
dotenv.config();

const app = express();
const port = process.env.PORT || 4000;

// Middleware
app.use(cors());
app.use(express.json());

// --- ROUTES ---

// Health check
app.get("/health", (req, res) => {
    res.json({ 
        status: "ok", 
        message: "Roadway API is running perfectly",
        timestamp: new Date().toISOString()
    });
});

// GET all roadmaps for a user
app.get("/api/roadmaps", async (req, res) => {
    const { userId } = req.query;
    
    if (!userId || typeof userId !== 'string') {
        return res.status(400).json({ error: "userId is required" });
    }

    try {
        const roadmaps = await prisma.roadmap.findMany({
            where: { userId },
            include: {
                nodes: true,
                edges: true
            },
            orderBy: { createdAt: 'desc' }
        });
        res.json(roadmaps);
    } catch (error) {
        console.error("Error fetching roadmaps:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

// GET a single roadmap with all nodes and edges
app.get("/api/roadmaps/:id", async (req, res) => {
    const { id } = req.params;

    try {
        const roadmap = await prisma.roadmap.findUnique({
            where: { id },
            include: {
                nodes: true,
                edges: true
            }
        });
        
        if (!roadmap) {
            return res.status(404).json({ error: "Roadmap not found" });
        }
        
        res.json(roadmap);
    } catch (error) {
        console.error("Error fetching roadmap:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

// POST to update roadmap state (nodes and edges)
app.post("/api/roadmaps/:id/state", async (req, res) => {
    const { id } = req.params;
    const { nodes, edges } = req.body;

    try {
        // Simple strategy: Clear old state and insert new
        // For production, a more granular sync or UPSERT would be better
        await prisma.$transaction([
            prisma.node.deleteMany({ where: { roadmapId: id } }),
            prisma.edge.deleteMany({ where: { roadmapId: id } }),
            prisma.node.createMany({
                data: nodes.map((node: any) => ({
                    id: node.id,
                    roadmapId: id,
                    type: node.type || "default",
                    posX: node.position.x,
                    posY: node.position.y,
                    data: node.data || {},
                    width: node.measured?.width || null,
                    height: node.measured?.height || null
                }))
            }),
            prisma.edge.createMany({
                data: edges.map((edge: any) => ({
                    id: edge.id,
                    roadmapId: id,
                    source: edge.source,
                    target: edge.target,
                    data: edge.data || null,
                    style: edge.style || null
                }))
            })
        ]);

        res.json({ message: "State updated successfully" });
    } catch (error) {
        console.error("Error updating roadmap state:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

// POST to create a new roadmap
app.post("/api/roadmaps", async (req, res) => {
    const { userId, title, description, email, name } = req.body;

    if (!userId || !title) {
        return res.status(400).json({ error: "userId and title are required" });
    }

    try {
        console.log(`Creating roadmap for user ${userId}: ${title}`);
        
        // Ensure user exists (Lazy Sync)
        await prisma.user.upsert({
            where: { id: userId },
            update: { 
                email: email || undefined,
                name: name || undefined
            },
            create: { 
                id: userId, 
                email: email || `${userId}@placeholder.com`,
                name: name || userId.split("-")[0] 
            }
        });

        const newRoadmap = await prisma.roadmap.create({
            data: {
                userId,
                title,
                description
            }
        });
        
        console.log(`Roadmap created successfully: ${newRoadmap.id}`);
        res.status(201).json(newRoadmap);
    } catch (error: any) {
        console.error("Error creating roadmap:", error);
        res.status(500).json({ 
            error: "Failed to create roadmap",
            details: error.message,
            stack: process.env.NODE_ENV === 'development' ? error.stack : undefined
        });
    }
});

// DELETE a roadmap
app.delete("/api/roadmaps/:id", async (req, res) => {
    const { id } = req.params;

    try {
        await prisma.roadmap.delete({
            where: { id }
        });
        res.json({ message: "Roadmap deleted successfully" });
    } catch (error) {
        console.error("Error deleting roadmap:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

// POST to sync user from Supabase
app.post("/api/users/sync", async (req, res) => {
    const { id, email, name } = req.body;

    if (!id || !email) {
        return res.status(400).json({ error: "id and email are required" });
    }

    try {
        const user = await prisma.user.upsert({
            where: { id },
            update: { email, name },
            create: { id, email, name }
        });
        res.json(user);
    } catch (error) {
        console.error("Error syncing user:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

// START SERVER
app.listen(port, () => {
    console.log(`[server]: API is running at http://localhost:${port}`);
});

export default app;
