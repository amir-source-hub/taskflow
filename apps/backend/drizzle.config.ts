import { defineConfig } from "drizzle-kit";
import { config } from "./src/config"
import "dotenv/config"


export default defineConfig({
  schema: "./src/database/schema",
  out: "./src/database/migrations",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.database_url!,
  },
});