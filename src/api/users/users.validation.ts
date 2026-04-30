import { z, ZodType } from 'zod';

export class UsersValidation {
  static readonly CREATE: ZodType = z.object({
    email: z.coerce.string().min(1).max(200),
    full_name: z.coerce.string().min(1).max(200),
    password: z.coerce.string().min(1).max(200),
    role: z.coerce.string().min(1).max(200).optional(),
  });

  static readonly UPDATE: ZodType = z.object({
    id: z.coerce.number().min(1),
    email: z.coerce.string().min(1).max(200).optional(),
    full_name: z.coerce.string().min(1).max(200).optional(),
    password: z.coerce.string().min(1).max(200).optional(),
    role: z.coerce.string().min(1).max(200).optional(),
  });
}
