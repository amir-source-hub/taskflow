import { pgTable, uuid, varchar, timestamp } from "drizzle-orm/pg-core";
import { users } from "./users.schema.js";

export const sessions = pgTable("sessions", {
  id:               uuid("id").primaryKey().defaultRandom(),
  userId:           uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  refreshTokenHash: varchar("refresh_token_hash", { length: 255 }).notNull(),
  userAgent:        varchar("user_agent", { length: 500 }),
  ipAddress:        varchar("ip_address", { length: 45 }),
  lastUsedAt:       timestamp("last_used_at").notNull().defaultNow(),
  expiresAt:        timestamp("expires_at").notNull(),
  createdAt:        timestamp("created_at").notNull().defaultNow(),
});

export type Session    = typeof sessions.$inferSelect;
export type NewSession = typeof sessions.$inferInsert;