import fs from "node:fs";
import path from "node:path";
import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
  prismaUrl: string | undefined;
};

const projectRoot = process.env.INIT_CWD || process.cwd();

const resolveDatabaseUrl = (): string => {
  const configured = process.env.DATABASE_URL?.trim();
  if (!configured) {
    return "file:./dev.db";
  }

  // Guard against common misconfiguration where users set file:./prisma/dev.db.
  // Prisma resolves relative SQLite URLs from prisma/schema.prisma already.
  if (configured.startsWith("file:./prisma/")) {
    return configured.replace("file:./prisma/", "file:./");
  }

  return configured;
};

export const resolvedDatabaseUrl = resolveDatabaseUrl();

const ensureSqliteFileExists = (databaseUrl: string) => {
  if (!databaseUrl.startsWith("file:")) return;

  const rawPath = databaseUrl.slice("file:".length);
  if (!rawPath || rawPath === ":memory:") return;

  let absolutePath: string;
  if (rawPath.startsWith("./") || rawPath.startsWith("../")) {
    absolutePath = path.resolve(projectRoot, "prisma", rawPath);
  } else {
    const osPath =
      rawPath.startsWith("/") && /^[A-Za-z]:/.test(rawPath.slice(1))
        ? rawPath.slice(1)
        : rawPath;
    absolutePath = osPath.replace(/\//g, path.sep);
  }

  const dir = path.dirname(absolutePath);

  fs.mkdirSync(dir, { recursive: true });
  if (!fs.existsSync(absolutePath)) {
    fs.closeSync(fs.openSync(absolutePath, "a"));
  }
};

ensureSqliteFileExists(resolvedDatabaseUrl);
process.env.DATABASE_URL = resolvedDatabaseUrl;

export const prisma =
  globalForPrisma.prisma && globalForPrisma.prismaUrl === resolvedDatabaseUrl
    ? globalForPrisma.prisma
    : new PrismaClient({
        log:
          process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
      });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
  globalForPrisma.prismaUrl = resolvedDatabaseUrl;
}

let initPromise: Promise<void> | null = null;

export const ensureDatabaseReady = async (): Promise<void> => {
  if (initPromise) {
    return initPromise;
  }

  initPromise = (async () => {
    await prisma.$executeRawUnsafe(`
      CREATE TABLE IF NOT EXISTS "Transaction" (
        "id" TEXT NOT NULL PRIMARY KEY,
        "description" TEXT NOT NULL,
        "amount" REAL NOT NULL,
        "type" TEXT NOT NULL,
        "category" TEXT NOT NULL,
        "date" TEXT NOT NULL,
        "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
        "updatedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
      );
    `);
  })();

  return initPromise;
};
