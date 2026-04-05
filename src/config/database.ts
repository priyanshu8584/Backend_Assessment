import { PrismaClient } from "@prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import path from "path";

/**
 * Centralized Prisma client instance.
 * Prisma 7 requires a driver adapter — we use better-sqlite3 for local SQLite.
 */

const dbPath = path.resolve(__dirname, "../../dev.db");
const adapter = new PrismaBetterSqlite3({ url: dbPath });

// @ts-ignore - Prisma 7 generated types may lag behind runtime API
const prisma = new PrismaClient({ adapter } as any);

export default prisma;

