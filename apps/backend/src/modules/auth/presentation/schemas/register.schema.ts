import z, { email } from "zod";

export const registerSchema = z.object({
  name:     z.string().min(2).max(255),
  email:    z.string().email(),
  password: z.string().min(4).max(72),
});