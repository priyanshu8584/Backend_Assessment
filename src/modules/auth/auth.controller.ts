import { Request, Response, NextFunction } from "express";
import { authService } from "./auth.service";
import { ApiResponse } from "../../utils/ApiResponse";
import { AuthenticatedRequest } from "../../types";

export const authController = {
  /**
   * POST /api/auth/register
   */
  async register(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await authService.register(req.body);

      const response = ApiResponse.created(result, "User registered successfully");
      res.status(response.statusCode).json(response);
    } catch (error) {
      next(error);
    }
  },

  /**
   * POST /api/auth/login
   */
  async login(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await authService.login(req.body);

      const response = ApiResponse.ok(result, "Login successful");
      res.status(response.statusCode).json(response);
    } catch (error) {
      next(error);
    }
  },

  /**
   * GET /api/auth/me
   */
  async getProfile(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const user = await authService.getProfile(req.user!.userId);

      const response = ApiResponse.ok(user, "Profile retrieved successfully");
      res.status(response.statusCode).json(response);
    } catch (error) {
      next(error);
    }
  },
};
