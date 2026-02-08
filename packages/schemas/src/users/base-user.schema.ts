import { z } from 'zod';

export const BaseUserSchema = z.object({
  id: z.string().uuid(),
  email: z.string().email(),
  name: z.string().trim().min(1).max(120),
});

export type BaseUser = z.infer<typeof BaseUserSchema>;
