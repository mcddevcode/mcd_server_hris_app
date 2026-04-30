import { z, ZodType } from 'zod';

export class EmployeeValidation {
  static readonly ADD_EMPLOYEE: ZodType = z.object({
    name: z.coerce.string().min(1).max(200),
    unit: z.coerce.string().min(1).max(200),
  });

  static readonly DELETE_EMPLOYEE: ZodType = z.object({
    id: z.coerce.number().min(1).max(200),
  });

  static readonly GET_BY_ID: ZodType = z.object({
    id: z.coerce.number().min(1).max(200),
  });
}
