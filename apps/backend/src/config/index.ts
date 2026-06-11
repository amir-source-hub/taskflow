
import { email } from "zod";
import { env } from "./env";

export const config = {
    server : {
        node_env : env.NODE_ENV,
        PORT : env.PORT,
        clientUrl: env.CLIENT_URL,
        isDev: env.NODE_ENV === "development",
        isProd: env.NODE_ENV === "production",
        isTest: env.NODE_ENV === "test",
    },
    database: {
        database_url : env.DATABASE_URL
    },
    jwt : {
        accessSecret : env.JWT_ACCESS_SECRET,
        refreshSecret : env.JWT_REFRESH_SECRET,
        accessExpire : env.JWT_ACCESS_EXPIRE,
        refreshExpire : env.JWT_REFRESH_EXPIRE
    },
    email : {
        resendApiKey : env.RESEND_API_KEY,
    }
    // redis, email 
} as const;