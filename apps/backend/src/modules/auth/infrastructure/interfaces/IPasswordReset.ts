import { EmailVerificationToken, PasswordResetToken } from "../../../../database/schema";


export interface IPasswordReset {
    createPasswordResetToken(userId: string, tokenHash: string): Promise<void>,
    findPasswordResetToken(tokenHash: string) : Promise<PasswordResetToken | undefined>,
    deletePasswordResetToken(userId: string): Promise<void>
}
