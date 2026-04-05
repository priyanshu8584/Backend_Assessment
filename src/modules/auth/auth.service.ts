import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import prisma from "../../config/database";
import { env } from "../../config/env";
import { ApiError } from "../../utils/ApiError";
import { RegisterInput, LoginInput } from "./auth.schema";
import { JwtPayload, Role, Status, SafeUser } from "../../types";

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

/**
 * Generates a JWT token for the given user.
 */
const generateToken = (user: SafeUser): string => {
  const payload: JwtPayload = {
    userId: user.id,
    email: user.email,
    role: user.role as Role,
  };

  return jwt.sign(payload, env.JWT_SECRET, {
    expiresIn: env.JWT_EXPIRES_IN,
  } as jwt.SignOptions);
};

export const authService = {
  /**
   * Register a new user.
   */
  async register(data: RegisterInput) {
    // Check if email already exists
    const existing = await prisma.user.findUnique({
      where: { email: data.email },
    });

    if (existing) {
      throw ApiError.conflict("A user with this email already exists");
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(data.password, 12);

    // Create user
    const user = await prisma.user.create({
      data: {
        email: data.email,
        name: data.name,
        password: hashedPassword,
        role: data.role || Role.VIEWER,
        status: Status.ACTIVE,
      },
    });

    const safeUser = excludePassword(user);
    const token = generateToken(safeUser);

    return { user: safeUser, token };
  },

  /**
   * Authenticate user with email and password.
   */
  async login(data: LoginInput) {
    // Find user by email
    const user = await prisma.user.findUnique({
      where: { email: data.email },
    });

    if (!user) {
      throw ApiError.unauthorized("Invalid email or password");
    }

    // Check if user is active
    if (user.status === Status.INACTIVE) {
      throw ApiError.forbidden(
        "Your account has been deactivated. Please contact an administrator."
      );
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(data.password, user.password);

    if (!isPasswordValid) {
      throw ApiError.unauthorized("Invalid email or password");
    }

    const safeUser = excludePassword(user);
    const token = generateToken(safeUser);

    return { user: safeUser, token };
  },

  /**
   * Get user profile by ID.
   */
  async getProfile(userId: string) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      throw ApiError.notFound("User not found");
    }

    return excludePassword(user);
  },
};
