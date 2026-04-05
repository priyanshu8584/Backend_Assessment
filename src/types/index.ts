import { Request } from "express";

// ── Role & Status Enums ──────────────────────────────────────────────

export enum Role {
  VIEWER = "VIEWER",
  ANALYST = "ANALYST",
  ADMIN = "ADMIN",
}

export enum Status {
  ACTIVE = "ACTIVE",
  INACTIVE = "INACTIVE",
}

// ── JWT Payload ──────────────────────────────────────────────────────

export interface JwtPayload {
  userId: string;
  email: string;
  role: Role;
}

// ── Authenticated Request ────────────────────────────────────────────

export interface AuthenticatedRequest extends Request {
  user?: {
    userId: string;
    email: string;
    role: Role;
    name: string;
    status: Status;
  };
}

// ── User (safe — no password) ────────────────────────────────────────

export interface SafeUser {
  id: string;
  email: string;
  name: string;
  role: string;
  status: string;
  createdAt: Date;
  updatedAt: Date;
}
