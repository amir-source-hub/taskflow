import { pgTable, uuid, primaryKey, varchar, timestamp } from "drizzle-orm/pg-core"
import { users } from "./users.schema"

export const emailVerificationTokens = pgTable("email_verification_tokens", {
    id : uuid("id").primaryKey().defaultRandom(),
    userId : uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade"}),
    tokenHash : varchar("token_hash", { length: 255 }).notNull(),
    expiresAt : timestamp("expires_at").notNull(),
    createdAt : timestamp("created_at").notNull().defaultNow()
});

export type EmailVerificationToken = typeof emailVerificationTokens.$inferSelect;
export type NewEmailVerificationToken = typeof emailVerificationTokens.$inferInsert;

