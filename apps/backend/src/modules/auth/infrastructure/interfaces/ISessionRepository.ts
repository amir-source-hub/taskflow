import { Session } from "../../../../database/schema"


export interface ISessionRepository {
    createSession (userId: string, refreshTokenHash: string, userAgent?: string, ipAddress?: string): Promise<Session>,
    findByRefreshTokenHash(refreshTokenHash: string) : Promise<Session | undefined>,
    findAllByUserId(userId: string): Promise<Session[]>,
    updateLastUsed(id: string): Promise<void>,
    deleteById(id: string): Promise<void>,
    deleteByRefreshTokenHash(refreshTokenHash: string) : Promise<void>,
    deleteByUserId(userId: string) : Promise<void>
}