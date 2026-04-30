import { z, ZodType } from 'zod';

export class EventValidation {
  static readonly CHECK_IN: ZodType = z.object({
    lat: z.coerce.number().min(-90, { message: 'Latitude minimal -90' }).max(90, { message: 'Latitude maksimal 90' }),
    lng: z.coerce.number().min(-180, { message: 'Longitude minimal -180' }).max(180, { message: 'Longitude maksimal 180' }),
    name: z.coerce.string().min(1),
    description: z.coerce.string().optional().nullable(),
  });

  static readonly CHECK_OUT: ZodType = z.object({
    id: z.coerce.number().min(1),
    lat: z.coerce.number().min(-90, { message: 'Latitude minimal -90' }).max(90, { message: 'Latitude maksimal 90' }),
    lng: z.coerce.number().min(-180, { message: 'Longitude minimal -180' }).max(180, { message: 'Longitude maksimal 180' }),
    reason: z.coerce.string().optional().nullable(),
  });

  static readonly GET_BY_MONTH_YEAR: ZodType = z.object({
    month: z.coerce.number().min(1).max(12),
    year: z.coerce.number().min(1),
  });
}
