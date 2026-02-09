import { CreateUserSchema } from '@outflow/schemas';
import { createZodDto } from 'nestjs-zod';

export class CreateUserDto extends createZodDto(CreateUserSchema) {}
