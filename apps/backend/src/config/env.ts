import "dotenv/config";
import { z } from "zod";
import { logger } from "../shared/logger";


const envSchema = z.object({
    NODE_ENV : z.enum(["development", "production", "test"]).default("development"),
    PORT : z.coerce.number().default(5000),
    DATABASE_URL : z.string().min(1)
})

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
    logger.error("❌ Invalid environment variables:\n");
    parsed.error.issues.forEach((issue) => {
        console.error(`  ${issue.path.join(".")}: ${issue.message}`);
    });
    logger.error("\nServer cannot start. Fix your .env file.\n");
    process.exit(1);
}

export const env = parsed.data;