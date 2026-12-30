import { z } from 'zod';

export const updateProfileSchema = z.object({
  nickname: z.string().trim().min(1).max(50).optional(),
  introduction: z.string().trim().max(500).nullable().optional(),
}).refine((value) => value.nickname !== undefined || value.introduction !== undefined, {
  message: 'At least one profile field must be provided',
});
