import prisma from "../../config/database";
import { ApiError } from "../../utils/ApiError";
import { SafeUser } from "../../types";
import { UpdateRoleInput, UpdateStatusInput } from "./user.schema";

/**
 * Strips the password field from a user object.
 */
const excludePassword = (user: {
  id: string;
  email: string;
  name: string;
  password: string;
  role: string;
  status: string;
  createdAt: Date;
  updatedAt: Date;
}): SafeUser => {
  const { password: _, ...safeUser } = user;
  return safeUser;
};

export const userService = {
  /**
   * Get all users (with optional filters).
   */
  async getAllUsers(filters?: { role?: string; status?: string }) {
    const where: Record<string, string> = {};

    if (filters?.role) where.role = filters.role;
    if (filters?.status) where.status = filters.status;

    const users = await prisma.user.findMany({
      where,
      orderBy: { createdAt: "desc" },
    });

    return users.map(excludePassword);
  },

  /**
   * Get a single user by ID.
   */
  async getUserById(id: string) {
    const user = await prisma.user.findUnique({
      where: { id },
    });

    if (!user) {
      throw ApiError.notFound("User not found");
    }

    return excludePassword(user);
  },

  /**
   * Update a user's role.
   */
  async updateRole(id: string, data: UpdateRoleInput, currentUserId: string) {
    // Prevent self role change
    if (id === currentUserId) {
      throw ApiError.badRequest("You cannot change your own role");
    }

    const user = await prisma.user.findUnique({ where: { id } });

    if (!user) {
      throw ApiError.notFound("User not found");
    }

    const updated = await prisma.user.update({
      where: { id },
      data: { role: data.role },
    });

    return excludePassword(updated);
  },

  /**
   * Update a user's status (activate/deactivate).
   */
  async updateStatus(id: string, data: UpdateStatusInput, currentUserId: string) {
    // Prevent self deactivation
    if (id === currentUserId) {
      throw ApiError.badRequest("You cannot change your own status");
    }

    const user = await prisma.user.findUnique({ where: { id } });

    if (!user) {
      throw ApiError.notFound("User not found");
    }

    const updated = await prisma.user.update({
      where: { id },
      data: { status: data.status },
    });

    return excludePassword(updated);
  },

  /**
   * Delete a user.
   */
  async deleteUser(id: string, currentUserId: string) {
    // Prevent self deletion
    if (id === currentUserId) {
      throw ApiError.badRequest("You cannot delete your own account");
    }

    const user = await prisma.user.findUnique({ where: { id } });

    if (!user) {
      throw ApiError.notFound("User not found");
    }

    await prisma.user.delete({ where: { id } });
  },
};
