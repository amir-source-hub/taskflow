import { Resend } from "resend";
import { config } from "../../../../config";
import { IEmailService } from "../interfaces";


const resend = new Resend(config.email.resendApiKey);

export class ResendEmailService implements IEmailService {
    async sendVerificationEmail(to: string, token: string): Promise<void> {
        const verificationUrl = `${config.server.clientUrl}/api/v1/auth/verify-email?token=${token}`;

        await resend.emails.send({
            from:    "onboarding@resend.dev",
            to,
            subject: "Verify your email",
            html:    `<p>Click <a href="${verificationUrl}">here</a> to verify your email. Link expires in 24 hours.</p>`,
        });
    }

    async sendPasswordResetEmail(to: string, token: string): Promise<void> {
        const resetUrl = `${config.server.clientUrl}/api/v1/auth/reset-password?token=${token}`;
        await resend.emails.send({
            from:    "onboarding@resend.dev",
            to,
            subject: "Reset your password",
            html:    `<p>Click <a href="${resetUrl}">here</a> to reset your password. Link expires in 1 hour.</p>`,
        });
    }
}