import { Router } from "express";
import * as dashboardController from "./dashboard.controller";
import { authenticate } from "../../middleware/auth";
import { authorize } from "../../middleware/authorize";
import { Role } from "../../types";

const router = Router();

// Protect metrics with auth
router.use(authenticate);

// Only ADMIN and ANALYST can view the dashboard
router.get(
  "/summary",
  authorize(Role.ADMIN, Role.ANALYST),
  dashboardController.getDashboardSummary
);

export default router;
