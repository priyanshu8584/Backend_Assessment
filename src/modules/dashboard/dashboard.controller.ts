import { Response, NextFunction } from "express";
import { AuthenticatedRequest } from "../../types";
import * as dashboardService from "./dashboard.service";
import { ApiResponse } from "../../utils/ApiResponse";

export const getDashboardSummary = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const summary = await dashboardService.getSummary();
    const response = ApiResponse.ok(summary, "Dashboard summary retrieved successfully");
    res.status(response.statusCode).json(response);
  } catch (error) {
    next(error);
  }
};
