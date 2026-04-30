import { z, ZodType } from 'zod';

export class ShiftValidation {
  static readonly CREATE_SHIFT: ZodType = z.object({
    name: z.string().max(100, { message: 'Nama maksimal 100 karakter' }).optional(),

    start_time: z
      .string()
      .regex(/^([01]\d|2[0-3]):([0-5]\d):([0-5]\d)$/, {
        message: 'Format start_time harus HH:mm:ss',
      })
      .optional(),

    end_time: z
      .string()
      .regex(/^([01]\d|2[0-3]):([0-5]\d):([0-5]\d)$/, {
        message: 'Format end_time harus HH:mm:ss',
      })
      .optional(),

    description: z.string().optional(),
  });
}
