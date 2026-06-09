import z from "zod";

const registerSchema = z.object({
    name : z.string().min(3),
    email: z.email()
})