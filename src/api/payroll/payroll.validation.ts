import { z, ZodType } from 'zod';

export class PayrollValidation {
  static readonly GET_DATA_BY_DATE: ZodType = z.object({
    start_date: z.coerce
      .date()
      .optional()
      .nullable()
      .refine((val) => val == null || !isNaN(val.getTime()), {
        message: 'Invalid datetime format',
      }),
    end_date: z.coerce
      .date()
      .optional()
      .nullable()
      .refine((val) => val == null || !isNaN(val.getTime()), {
        message: 'Invalid datetime format',
      }),
  });
}
