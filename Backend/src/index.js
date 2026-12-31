import connectDB from "./config/db.js";

import express from "express";
import mongoose from "mongoose";

import cors from "cors";
import dns from "dns";
import dotenv from "dotenv";
import compression from "compression";

import authRoutes from "./routes/auth.routes.js";
import userRoutes from "./routes/user.routes.js";
import postRoutes from "./routes/post.routes.js";
import contactRouter from "./routes/contact.route.js";
import interactionRouter from "./routes/interaction.route.js";
import adminRoutes from "./routes/admin.route.js";

import {
  setupErrorHandlers,
  startServerWithErrorHandling,
  retryWithBackoff,
} from "./utils/errorHandler.js";

// Fix: Node.js's async DNS resolver fails on SRV lookups on some networks, Force it to use Google's public DNS which correctly handles mongodb+srv:// SRV records.
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const app = express();

// neccesary middlewares and configurations
dotenv.config();

// Connect DB with retry logic
retryWithBackoff(() => connectDB(), 5, 5000, "Database connection");

app.use(compression());
app.use(
  cors({
    origin: process.env.FRONTEND_URL,
  }),
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Prevent search engines from indexing raw backend API endpoints
app.use((req, res, next) => {
  res.setHeader("X-Robots-Tag", "noindex, nofollow");
  next();
});

app.get("/robots.txt", (req, res) => {
  res.type("text/plain").send("User-agent: *\nDisallow: /\n");
});

// index route (/) to print request method and body
app.use("/", (req, res, next) => {
  if (req.url !== "/health" && req.url !== "/ping") {
    console.log(req.method, req.url);
    // console.log("Body:",req.body);
  }
  next();
});

// index route (/)
app.get("/", (req, res) => {
  res.send("welcome to LookSphere backend");
});

// Simple ping endpoint for uptime robot to keep server alive
app.get("/ping", (req, res) => {
  console.log("=== PING ENDPOINT CALLED ===");
  res.status(200).json({
    status: "ok",
    timestamp: new Date().toISOString(),
    message: "Server is alive",
  });
});

// Health check endpoint for Render monitoring
app.get("/health", (req, res) => {
  const dbStatus = mongoose.connection.readyState;
  const statusMap = {
    0: "disconnected",
    1: "connected",
    2: "connecting",
    3: "disconnecting",
  };

  const healthStatus = {
    status: dbStatus === 1 ? "healthy" : "unhealthy",
    timestamp: new Date().toISOString(),
    database: statusMap[dbStatus] || "unknown",
    uptime: process.uptime(),
  };

  const statusCode = dbStatus === 1 ? 200 : 503;
  res.status(statusCode).json(healthStatus);
});

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/contact_support", contactRouter);
app.use("/api/interaction", interactionRouter);
app.use("/api/admin", adminRoutes);

// 404 handler - for unmatched routes
app.use((req, res, next) => {
  res.status(404).json({
    error: "Path not found. Kindly check the URL or try again later!",
  });
});

// Setup basic error handlers
setupErrorHandlers(app);

// Start server with error handling
const PORT = process.env.PORT || 5000;
startServerWithErrorHandling(app, PORT);
