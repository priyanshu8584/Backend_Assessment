import { Response, NextFunction } from "express";
import { ApiError } from "../utils/ApiError";
import { AuthenticatedRequest, Role } from "../types";

/**
 * Role-based authorization middleware factory.
 * Returns middleware that checks if the authenticated user
 * has one of the allowed roles.
 *
 * Usage: authorize(Role.ADMIN)
 *        authorize(Role.ADMIN, Role.ANALYST)
 */
export const authorize = (...allowedRoles: Role[]) => {
  return (
    req: AuthenticatedRequest,
    _res: Response,
    next: NextFunction
  ): void => {
    if (!req.user) {
      next(ApiError.unauthorized("Authentication required"));
      return;
    }

    if (!allowedRoles.includes(req.user.role)) {
      next(
        ApiError.forbidden(
          `Access denied. Required role(s): ${allowedRoles.join(", ")}. Your role: ${req.user.role}`
        )
      );
      return;
    }

    next();
  };
};
