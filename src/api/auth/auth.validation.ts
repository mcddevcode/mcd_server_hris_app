import { z, ZodType } from 'zod';

export class AuthValidation {
  static readonly LOGIN: ZodType = z.object({
    email: z.coerce.string().min(1).max(200),
    password: z.coerce.string().min(1).max(200),
  });
}
