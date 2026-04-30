import { z, ZodType } from 'zod';

export class EmployeeRequestValidation {
  static readonly EDIT_PERSONAL_INFORMATION: ZodType = z.object({
    full_name: z.coerce
      .string()
      .transform((val) => (val === '' ? null : val))
      .optional()
      .nullable(),
    nik: z.coerce
      .string()
      .regex(/^\d*$/, 'Hanya boleh angka')
      .transform((val) => (val === '' ? null : val))
      .optional()
      .nullable(),
    religion: z.coerce
      .string()
      .transform((val) => (val === '' ? null : val))
      .optional()
      .nullable(),
    birth_date: z.coerce
      .date()
      .optional()
      .nullable()
      .refine((val) => val == null || !isNaN(val.getTime()), {
        message: 'Invalid datetime format',
      }),
    marital_status: z.coerce
      .string()
      .transform((val) => (val === '' ? null : val))
      .optional()
      .nullable(),
    gender: z.coerce
      .string()
      .transform((val) => (val === '' ? null : val))
      .optional()
      .nullable(),
    number_of_children: z.coerce
      .number()
      .transform((val) => (isNaN(val) ? null : val))
      .optional()
      .nullable(),
    number_of_siblings: z.coerce
      .number()
      .transform((val) => (isNaN(val) ? null : val))
      .optional()
      .nullable(),
  });

  static readonly EDIT_CONTACT_INFORMATION: ZodType = z.object({
    email: z.coerce
      .string()
      .transform((val) => (val === '' ? null : val))
      .optional()
      .nullable(),
    phone_number: z.coerce
      .string()
      .transform((val) => (val === '' ? null : val))
      .optional()
      .nullable(),
    emergency_contact_name: z.coerce
      .string()
      .transform((val) => (val === '' ? null : val))
      .optional()
      .nullable(),
    emergency_contact_phone: z.coerce
      .string()
      .transform((val) => (val === '' ? null : val))
      .optional()
      .nullable(),
  });
}
