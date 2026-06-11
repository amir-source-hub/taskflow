import { and, eq, gt } from "drizzle-orm";
import { db } from "../../../../database/connection";
import { EmailVerificationToken, emailVerificationTokens } from "../../../../database/schema";
import { IEmailVerification } from "../interfaces/IEmailVerification";

export class DrizzleEmailVerification implements IEmailVerification {
    async createVerificationToken(userId: string, tokenHash: string): Promise<void> {
        await db.insert(emailVerificationTokens).values({
            userId,
            tokenHash,
            expiresAt : new Date(Date.now() + 24 * 60 * 60 * 1000), // 24 hours
        })
    }

    async findVerificationToken(tokenHash: string) : Promise<EmailVerificationToken | undefined> {
        const result = await db
            .select()
            .from(emailVerificationTokens)
            .where(
                and(
                    eq(emailVerificationTokens.tokenHash, tokenHash), 
                    gt(emailVerificationTokens.expiresAt, new Date()),
                ),
            )
            .limit(1);
        return result[0];
    }

    async deleteVerificationToken(userId: string): Promise<void> {
        await db.delete(emailVerificationTokens).where(eq(emailVerificationTokens.userId, userId));
    }

}
