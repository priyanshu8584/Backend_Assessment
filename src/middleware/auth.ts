import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import prisma from "../config/database";
import { env } from "../config/env";
import { ApiError } from "../utils/ApiError";
import { AuthenticatedRequest, JwtPayload, Role, Status } from "../types";

/**
 * Authentication middleware.
 * Extracts JWT from Authorization header, verifies it,
 * loads the user from DB, and attaches user info to the request.
 */
export const authenticate = async (
  req: AuthenticatedRequest,
  _res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      throw ApiError.unauthorized("Missing or invalid authorization header");
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(token, env.JWT_SECRET) as JwtPayload;

    // Fetch user from DB to ensure they still exist and are active
    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
    });

    if (!user) {
      throw ApiError.unauthorized("User no longer exists");
    }

    if (user.status === Status.INACTIVE) {
      throw ApiError.forbidden(
        "Your account has been deactivated. Please contact an administrator."
      );
    }

    // Attach user info to request
    req.user = {
      userId: user.id,
      email: user.email,
      role: user.role as Role,
      name: user.name,
      status: user.status as Status,
    };

    next();
  } catch (error) {
    if (error instanceof ApiError) {
      next(error);
    } else if (error instanceof jwt.JsonWebTokenError) {
      next(ApiError.unauthorized("Invalid or expired token"));
    } else {
      next(ApiError.unauthorized("Authentication failed"));
    }
  }
};
