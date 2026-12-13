import express from "express";
import cors from "cors";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { authMiddleware } from "./middleware/auth";
import "dotenv/config";

const app = express();

const databaseUrl = process.env.DATABASE_URL;
const accessSecret = process.env.JWT_SECRET;
const refreshSecret = process.env.REFRESH_SECRET;
if (!databaseUrl || !accessSecret || accessSecret.length < 32 || !refreshSecret || refreshSecret.length < 32) {
  throw new Error("DATABASE_URL and two JWT secrets of at least 32 characters are required");
}
const adapter = new PrismaPg({ connectionString: databaseUrl });
if (process.env.NODE_ENV === "production" && !process.env.FRONTEND_URL) {
  throw new Error("FRONTEND_URL is required in production");
}

// Create Prisma client with adapter
const prisma = new PrismaClient({ adapter });

app.use(cors({ origin: process.env.FRONTEND_URL || "http://localhost:3000" }));
app.use(express.json());
app.get("/health", async (_req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    res.json({ status: "ok" });
  } catch {
    res.status(503).json({ status: "unavailable" });
  }
});

// Auth Routes
app.post("/auth/register", async (req, res) => {
  try {
    const { email, password } = req.body ?? {};
    if (typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
        typeof password !== "string" || password.length < 8) {
      return res.status(400).json({ error: "Valid email and an 8-character password are required" });
    }

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ error: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: { email, password: hashedPassword }
    });

    res.json({ message: "User registered successfully" });
  } catch (error) {
    res.status(500).json({ error: "Registration failed" });
  }
});

app.post("/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body ?? {};
    if (typeof email !== "string" || typeof password !== "string") {
      return res.status(400).json({ error: "Email and password are required" });
    }

    const user = await prisma.user.findUnique({ where: { email } });

    if (!user) return res.status(401).json({ error: "Invalid credentials" });

    const match = await bcrypt.compare(password, user.password);

    if (!match) return res.status(401).json({ error: "Invalid credentials" });

    const accessToken = jwt.sign(
      { userId: user.id },
      process.env.JWT_SECRET!,
      { expiresIn: "15m" }
    );

    const refreshToken = jwt.sign(
      { userId: user.id },
      process.env.REFRESH_SECRET!,
      { expiresIn: "7d" }
    );

    res.json({ accessToken, refreshToken });
  } catch (error) {
    res.status(500).json({ error: "Login failed" });
  }
});

app.post("/auth/refresh", (req, res) => {
  try {
    const { refreshToken } = req.body ?? {};
    if (typeof refreshToken !== "string") return res.status(401).json({ error: "Invalid refresh token" });

    const payload = jwt.verify(refreshToken, process.env.REFRESH_SECRET!) as any;

    const newAccessToken = jwt.sign(
      { userId: payload.userId },
      process.env.JWT_SECRET!,
      { expiresIn: "15m" }
    );

    res.json({ accessToken: newAccessToken });
  } catch {
    res.status(401).json({ error: "Invalid refresh token" });
  }
});

// Task Routes
app.get("/tasks", authMiddleware, async (req: any, res) => {
  try {
    const { page = 1, status, search } = req.query;
    const pageNumber = Number(page);
    if (!Number.isSafeInteger(pageNumber) || pageNumber < 1 ||
        (status && status !== "pending" && status !== "done") ||
        (search && (typeof search !== "string" || search.length > 100))) {
      return res.status(400).json({ error: "Invalid task filters" });
    }

    const whereClause: any = {
      userId: req.userId,
    };

    if (status) {
      whereClause.status = String(status);
    }

    if (search) {
      whereClause.title = { contains: String(search) };
    }

    const tasks = await prisma.task.findMany({
      where: whereClause,
      skip: (pageNumber - 1) * 5,
      take: 5,
      orderBy: { id: 'desc' }
    });

    const totalTasks = await prisma.task.count({
      where: whereClause
    });

    res.json({ 
      tasks, 
      totalPages: Math.ceil(totalTasks / 5),
      currentPage: pageNumber,
      totalTasks
    });
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch tasks" });
  }
});

app.post("/tasks", authMiddleware, async (req: any, res) => {
  try {
    if (typeof req.body?.title !== "string" || !req.body.title.trim() || req.body.title.length > 200) {
      return res.status(400).json({ error: "Title must be 1–200 characters" });
    }
    const task = await prisma.task.create({
      data: {
        title: req.body.title.trim(),
        userId: req.userId
      }
    });

    res.json(task);
  } catch (error) {
    res.status(500).json({ error: "Failed to create task" });
  }
});

app.patch("/tasks/:id", authMiddleware, async (req: any, res) => {
  try {
    const taskId = Number(req.params.id);
    if (typeof req.body?.title !== "string" || !req.body.title.trim() || req.body.title.length > 200) {
      return res.status(400).json({ error: "Title must be 1–200 characters" });
    }
    
    // Verify task belongs to user
    const existingTask = await prisma.task.findFirst({
      where: { id: taskId, userId: req.userId }
    });

    if (!existingTask) {
      return res.status(404).json({ error: "Task not found" });
    }

    const updated = await prisma.task.update({
      where: { id: taskId },
      data: { title: req.body.title.trim() }
    });

    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: "Failed to update task" });
  }
});

app.delete("/tasks/:id", authMiddleware, async (req: any, res) => {
  try {
    const taskId = Number(req.params.id);
    
    // Verify task belongs to user
    const existingTask = await prisma.task.findFirst({
      where: { id: taskId, userId: req.userId }
    });

    if (!existingTask) {
      return res.status(404).json({ error: "Task not found" });
    }

    await prisma.task.delete({
      where: { id: taskId }
    });

    res.json({ message: "Task deleted" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete task" });
  }
});

app.patch("/tasks/:id/toggle", authMiddleware, async (req: any, res) => {
  try {
    const taskId = Number(req.params.id);
    
    const task = await prisma.task.findFirst({
      where: { id: taskId, userId: req.userId }
    });

    if (!task) {
      return res.status(404).json({ error: "Task not found" });
    }

    const updated = await prisma.task.update({
      where: { id: task.id },
      data: {
        status: task.status === "pending" ? "done" : "pending"
      }
    });

    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: "Failed to toggle task status" });
  }
});

const port = Number(process.env.PORT || 5000);
prisma.$connect().then(async () => {
  await prisma.$queryRaw`SELECT 1`;
  app.listen(port, "0.0.0.0", () => console.log(`Task manager API listening on ${port}`));
}).catch(error => {
  console.error("Database connection failed:", error);
  process.exit(1);
});
