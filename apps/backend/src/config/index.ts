
import { env } from "./env";

export const config = {
    server : {
        node_env : env.NODE_ENV,
        PORT : env.PORT,
        isDev: env.NODE_ENV === "development",
        isProd: env.NODE_ENV === "production",
        isTest: env.NODE_ENV === "test",
    },
    database: {
        database_url : env.DATABASE_URL
    },
    // jwt, redis, email 
} as const;