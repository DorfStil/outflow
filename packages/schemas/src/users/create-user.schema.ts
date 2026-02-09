import { z } from "zod";
import { BaseUserSchema } from "./base-user.schema";

export const CreateUserSchema = BaseUserSchema.pick({
  email: true,
  password: true,
});

export type CreateUserPayload = z.infer<typeof CreateUserSchema>;
