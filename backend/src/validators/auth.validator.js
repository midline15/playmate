import { z } from 'zod';

const passwordSchema = z.string()
  .min(8, 'Password must contain at least 8 characters')
  .refine((value) => Buffer.byteLength(value, 'utf8') <= 72, {
    message: 'Password must not exceed 72 UTF-8 bytes',
  });

export const signupSchema = z.object({
  email: z.string().trim().email().max(255),
  password: passwordSchema,
  nickname: z.string().trim().min(1).max(50),
});

export const loginSchema = z.object({
  email: z.string().trim().email().max(255),
  password: z.string().min(1).refine((value) => Buffer.byteLength(value, 'utf8') <= 72, {
    message: 'Password must not exceed 72 UTF-8 bytes',
  }),
});
