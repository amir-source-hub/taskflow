import { defineConfig } from "drizzle-kit";
import { config } from "dotenv";

config({ path: ".env" });

const url = process.env["DATABASE_URL"];
if (!url) throw new Error("DATABASE_URL is not set");

export default defineConfig({
  schema: "./src/database/schema/index.ts",
  out: "./src/database/migrations",
  dialect: "postgresql",
  dbCredentials: { url },
});