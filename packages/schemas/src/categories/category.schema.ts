import { z } from "zod"

export const CategorySchema = {
  id: z.uuid(),
  name: z.string().min(3).max(20),
  userId: z.uuid(),
}

export type CategoryEntity = z.infer<typeof CategorySchema>;
