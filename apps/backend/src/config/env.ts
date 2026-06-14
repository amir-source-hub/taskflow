import "dotenv/config";
import { z } from "zod";


const envSchema = z.object({
    NODE_ENV : z.enum(["development", "production", "test"]).default("development"),
    PORT : z.coerce.number().default(5000),
    DATABASE_URL : z.string().min(1),
    JWT_REFRESH_SECRET : z.string().min(1),
    JWT_REFRESH_EXPIRE: z.string().default("7d"),
    JWT_ACCESS_SECRET : z.string().min(1),
    JWT_ACCESS_EXPIRE:  z.string().default("15m"),
    RESEND_API_KEY : z.string().min(1),
    CLIENT_URL : z.string().url().default("http://localhost:3000"),
    GOOGLE_CLIENT_ID:     z.string().min(1),
    GOOGLE_CLIENT_SECRET: z.string().min(1),
    GITHUB_CLIENT_ID:     z.string().min(1),
    GITHUB_CLIENT_SECRET: z.string().min(1),
    OAUTH_CALLBACK_URL:   z.string().url(),
})

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
    console.error("❌ Invalid environment variables:\n");
    parsed.error.issues.forEach((issue) => {
        console.error(`  ${issue.path.join(".")}: ${issue.message}`);
    });
    console.error("\nServer cannot start. Fix your .env file.\n");
    process.exit(1);
}

export const env = parsed.data;