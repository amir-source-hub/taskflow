import { and, eq, gt } from "drizzle-orm";
import { db } from "../../../../database/connection";
import { PasswordResetToken, passwordResetTokens } from "../../../../database/schema";
import { IPasswordReset } from "../interfaces/IPasswordReset";

export class DrizzlePasswordResetRepository implements IPasswordReset{
    async createPasswordResetToken(userId: string, tokenHash: string): Promise<void> {
        await db.delete(passwordResetTokens).where(eq(passwordResetTokens.userId, userId));
        await db.insert(passwordResetTokens).values({
        userId,
        tokenHash,
        expiresAt: new Date(Date.now() + 60 * 60 * 1000), // 1 hour
        });
    }

    async findPasswordResetToken(tokenHash: string) : Promise<PasswordResetToken | undefined> {
        const result = await db
        .select()
        .from(passwordResetTokens)
        .where(
            and(
            eq(passwordResetTokens.tokenHash, tokenHash),
            gt(passwordResetTokens.expiresAt, new Date()),
            ),
        )
        .limit(1);
        return result[0];
    }

    async deletePasswordResetToken(userId: string): Promise<void> {
        await db.delete(passwordResetTokens).where(eq(passwordResetTokens.userId, userId));
    }
}
