import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { errorHandler } from "./middleware/errorHandler";
import authRoutes from "./modules/auth/auth.routes";
import userRoutes from "./modules/users/user.routes";
import recordRoutes from "./modules/records/record.routes";
import dashboardRoutes from "./modules/dashboard/dashboard.routes";

const app = express();

// ── Global Middleware ────────────────────────────────────────────────

app.use(helmet());                          // Security headers
app.use(cors());                            // Cross-origin requests
app.use(morgan("dev"));                     // HTTP request logging
app.use(express.json({ limit: "10mb" }));   // JSON body parsing
app.use(express.urlencoded({ extended: true }));

// ── Health Check ─────────────────────────────────────────────────────

app.get("/api/health", (_req, res) => {
  res.json({
    success: true,
    message: "Finance Management API is running",
    timestamp: new Date().toISOString(),
  });
});

// ── API Routes ───────────────────────────────────────────────────────

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/records", recordRoutes);
app.use("/api/dashboard", dashboardRoutes);

// ── 404 Handler ──────────────────────────────────────────────────────

app.use((_req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

// ── Global Error Handler ─────────────────────────────────────────────

app.use(errorHandler);

export default app;
