import { pgTable } from "drizzle-orm/pg-core";
import { PgTable, uuid, varchar, boolean, timestamp } from "drizzle-orm/pg-core";

export const users = pgTable("users", {
    id:  uuid("id").primaryKey().defaultRandom(),
    name: varchar("name", {length: 255}).notNull(),
    email: varchar("email", {length: 255}).notNull().unique(),
    passwordHash : varchar("password_hash", {length: 255}).notNull(),
    avatarUrl : varchar("avatar_url", {length: 500}),
    isEmailVerified: boolean("is_email_verified").notNull(),
    createdAt : timestamp("created_at").notNull().defaultNow(),
    updatedAt : timestamp("updated_at").notNull().defaultNow(),
    deletedAt : timestamp("deleted_at")
});

export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;