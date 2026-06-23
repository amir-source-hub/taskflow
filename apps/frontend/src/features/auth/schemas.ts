import { z } from "zod"

export const loginSchema = z.object({
    email: z.string().min(1, 'Email is Required').email('Enter a valid Email'),
    password: z.string().min(4, 'Password must be at least 4 characters').max(72),
});
export type LoginFormValues = z.infer<typeof loginSchema>;

export const registerSchema = z.object({
    name: z.string().min(2, 'Name must be at least 2 characters'),
    email: z.string().min(1, 'Email is Required').email('Enter a valid Email'),
    password: z
        .string()
        .min(4, 'Password must be at least 4 characters')
        .regex(/[A-Z]/, 'Must include an uppercase letter')
        .regex(/[0-9]/, 'Must include a number')
        .max(72),
    confirmPassword:  z.string().min(1, 'Please confirm your password'),
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword']
});
export type RegisterFormValues = z.infer<typeof registerSchema>;


export const forgotPasswordSchema = z.object({
    email: z.string().min(1, 'Email is required').email('Enter a valid email'),
});
export type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>;

export const resetPasswordSchema = z.object({
    password: z
      .string()
      .min(8, 'Password must be at least 8 characters')
      .regex(/[A-Z]/, 'Must include an uppercase letter')
      .regex(/[0-9]/, 'Must include a number')
      .max(72),
    confirmPassword: z.string().min(1, 'Please confirm your password'),
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
});
export type ResetPasswordFormValues = z.infer<typeof resetPasswordSchema>;

export const resendVerificationSchema = z.object({
    email: z.string().min(1, 'Email is required').email('Enter a valid email'),
});
export type ResendVerificationFormValues = z.infer<typeof resendVerificationSchema>;