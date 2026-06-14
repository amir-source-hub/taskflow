import { eq } from "drizzle-orm";
import { db } from "../../../../database/connection";
import { Session, sessions } from "../../../../database/schema";
import { ISessionRepository } from "../interfaces";

export class DrizzleSessionRepository implements ISessionRepository {

    async createSession(userId: string, refreshTokenHash: string, userAgent?: string, ipAddress?: string): Promise<Session> {
        const result = await db
        .insert(sessions)
        .values({
            userId, 
            refreshTokenHash, 
            userAgent, 
            ipAddress, 
            expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
        }).returning();
        return result[0];
    }
      
    async findByRefreshTokenHash(refreshTokenHash: string): Promise<Session | undefined> {
        const result = await db.select().from(sessions).where(eq(sessions.refreshTokenHash, refreshTokenHash)).limit(1);
        return result[0];
    }

    async findAllByUserId(userId: string): Promise<Session[]> {
        return db.select().from(sessions).where(eq(sessions.userId, userId));
    }

    async updateLastUsed(id: string): Promise<void> {
        await db.update(sessions).set( {lastUsedAt: new Date()}).where(eq(sessions.id, id));
    }

    async deleteById(id: string): Promise<void> {
        await db.delete(sessions).where(eq(sessions.id, id));
    }
    
    async deleteByRefreshTokenHash(refreshTokenHash: string): Promise<void> {
        await db.delete(sessions).where(eq(sessions.refreshTokenHash, refreshTokenHash));
    }

    async deleteByUserId(userId: string): Promise<void> {
        await db.delete(sessions).where(eq(sessions.userId, userId));
    }
    }
