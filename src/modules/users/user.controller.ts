import { Response, NextFunction } from "express";
import { userService } from "./user.service";
import { ApiResponse } from "../../utils/ApiResponse";
import { AuthenticatedRequest } from "../../types";

export const userController = {
  /**
   * GET /api/users
   */
  async getAll(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const { role, status } = req.query;
      const users = await userService.getAllUsers({
        role: role as string | undefined,
        status: status as string | undefined,
      });

      const response = ApiResponse.ok(users, "Users retrieved successfully");
      res.status(response.statusCode).json(response);
    } catch (error) {
      next(error);
    }
  },

  /**
   * GET /api/users/:id
   */
  async getById(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const user = await userService.getUserById(req.params.id as string);

      const response = ApiResponse.ok(user, "User retrieved successfully");
      res.status(response.statusCode).json(response);
    } catch (error) {
      next(error);
    }
  },

  /**
   * PATCH /api/users/:id/role
   */
  async updateRole(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const user = await userService.updateRole(
        req.params.id as string,
        req.body,
        req.user!.userId
      );

      const response = ApiResponse.ok(user, "User role updated successfully");
      res.status(response.statusCode).json(response);
    } catch (error) {
      next(error);
    }
  },

  /**
   * PATCH /api/users/:id/status
   */
  async updateStatus(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const user = await userService.updateStatus(
        req.params.id as string,
        req.body,
        req.user!.userId
      );

      const response = ApiResponse.ok(user, "User status updated successfully");
      res.status(response.statusCode).json(response);
    } catch (error) {
      next(error);
    }
  },

  /**
   * DELETE /api/users/:id
   */
  async deleteUser(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      await userService.deleteUser(req.params.id as string, req.user!.userId);

      res.status(204).send();
    } catch (error) {
      next(error);
    }
  },
};
