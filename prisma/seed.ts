import { PrismaClient } from "@prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import bcrypt from "bcryptjs";
import path from "path";

const dbPath = path.resolve(__dirname, "../dev.db");
const adapter = new PrismaBetterSqlite3({ url: dbPath });
const prisma = new PrismaClient({ adapter } as any);

async function main() {
  console.log("🌱 Seeding database...");

  const hashedPassword = await bcrypt.hash("admin123", 12);

  const admin = await prisma.user.upsert({
    where: { email: "admin@finance.app" },
    update: {},
    create: {
      email: "admin@finance.app",
      name: "System Admin",
      password: hashedPassword,
      role: "ADMIN",
      status: "ACTIVE",
    },
  });

  console.log(`✅ Admin user created: ${admin.email} (ID: ${admin.id})`);

  // Create sample users for testing
  const viewerPassword = await bcrypt.hash("viewer123", 12);
  const analystPassword = await bcrypt.hash("analyst123", 12);

  const viewer = await prisma.user.upsert({
    where: { email: "viewer@finance.app" },
    update: {},
    create: {
      email: "viewer@finance.app",
      name: "Demo Viewer",
      password: viewerPassword,
      role: "VIEWER",
      status: "ACTIVE",
    },
  });

  const analyst = await prisma.user.upsert({
    where: { email: "analyst@finance.app" },
    update: {},
    create: {
      email: "analyst@finance.app",
      name: "Demo Analyst",
      password: analystPassword,
      role: "ANALYST",
      status: "ACTIVE",
    },
  });

  console.log(`✅ Viewer user created: ${viewer.email}`);
  console.log(`✅ Analyst user created: ${analyst.email}`);
  console.log("🌱 Seeding complete!");
}

main()
  .catch((e) => {
    console.error("❌ Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
