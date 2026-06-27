import { EmailVerificationToken } from "../../../../database/schema";


export interface IEmailVerification {
    createVerificationToken(userId: string, tokenHash: string): Promise<void> ,
    findVerificationToken(tokenHash: string): Promise<EmailVerificationToken | undefined>,
    deleteVerificationToken(userId: string): Promise<void>
}
