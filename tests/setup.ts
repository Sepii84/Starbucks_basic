import { execFileSync } from "child_process";
import path from "path";

process.env.AUTH_SECRET = process.env.AUTH_SECRET || "test-auth-secret-at-least-thirty-two-characters";

const databaseUrl = process.env.TEST_DATABASE_URL || process.env.DATABASE_URL;
const hasPostgresDatabase =
  Boolean(databaseUrl) &&
  (databaseUrl?.startsWith("postgresql://") || databaseUrl?.startsWith("postgres://"));

if (hasPostgresDatabase && databaseUrl) {
  process.env.DATABASE_URL = databaseUrl;

  const prismaCli = path.join(process.cwd(), "node_modules", "prisma", "build", "index.js");

  execFileSync(process.execPath, [prismaCli, "migrate", "deploy"], {
    env: process.env,
    stdio: "pipe",
  });
} else {
  process.env.SKIP_DB_TESTS = "true";
  console.warn("Skipping database integration tests. Set TEST_DATABASE_URL to a PostgreSQL database URL to run them.");
}

export {};
