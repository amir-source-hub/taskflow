import z, { email } from "zod";

export const resetSchema = z.object({
    token: z.string().min(2).max(255),
    password : z.string().min(4).max(72),
});