import z, { email } from "zod";

export const verifySchema = z.object({
    token: z.string().min(2).max(255),
});