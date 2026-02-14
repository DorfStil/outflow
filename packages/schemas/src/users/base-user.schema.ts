import { z } from 'zod';

export const BaseUserSchema = z.object({
  id: z.uuid(),
  email: z.email(),
  password: z.string(),
  createdAt: z.date(),
});

export type BaseUserEntity = z.infer<typeof BaseUserSchema>;
