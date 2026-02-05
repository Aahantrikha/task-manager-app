import express from "express";
import cors from "cors";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { PrismaClient } from "@prisma/client";
import { PrismaLibSql } from "@prisma/adapter-libsql";
import { authMiddleware } from "./middleware/auth";
import "dotenv/config";

const app = express();

// Create Prisma adapter
const adapter = new PrismaLibSql({
  url: "file:./dev.db"
});

// Create Prisma client with adapter
const prisma = new PrismaClient({ adapter });

app.use(cors());
app.use(express.json());

// Auth Routes
app.post("/auth/register", async (req, res) => {
  try {
    const { email, password } = req.body;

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
    const { email, password } = req.body;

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
    const { refreshToken } = req.body;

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
      skip: (Number(page) - 1) * 5,
      take: 5,
      orderBy: { id: 'desc' }
    });

    const totalTasks = await prisma.task.count({
      where: whereClause
    });

    res.json({ 
      tasks, 
      totalPages: Math.ceil(totalTasks / 5),
      currentPage: Number(page),
      totalTasks
    });
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch tasks" });
  }
});

app.post("/tasks", authMiddleware, async (req: any, res) => {
  try {
    const task = await prisma.task.create({
      data: {
        title: req.body.title,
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
    
    // Verify task belongs to user
    const existingTask = await prisma.task.findFirst({
      where: { id: taskId, userId: req.userId }
    });

    if (!existingTask) {
      return res.status(404).json({ error: "Task not found" });
    }

    const updated = await prisma.task.update({
      where: { id: taskId },
      data: req.body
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

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});