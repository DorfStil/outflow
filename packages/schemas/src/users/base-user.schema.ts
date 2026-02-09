import { z } from 'zod';

export const BaseUserSchema = z.object({
  id: z.uuid(),
  email: z.email(),
  password: z.string(),
});

export type BaseUserEntity = z.infer<typeof BaseUserSchema>;
