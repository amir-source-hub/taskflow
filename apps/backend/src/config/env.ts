import "dotenv/config";
import { ECDH } from "node:crypto";
import { z } from "zod";


const envSchema = z.object({
    NODE_ENV : z.enum(["development", "production", "test"]).default("development"),
    PORT : z.coerce.number().default(5000),
})

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
    console.log("❌ Invalid environment variables:\n");
    parsed.error.issues.forEach((issue) => {
        console.error(`  ${issue.path.join(".")}: ${issue.message}`);
    });
    console.error("\nServer cannot start. Fix your .env file.\n");
    process.exit(1);
}

export const env = parsed.data;