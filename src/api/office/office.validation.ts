import { z, ZodType } from 'zod';

export class CheckInValidation {
  static readonly CHECK_IN: ZodType = z.object({
    lat: z.coerce.number().min(-90, { message: 'Latitude minimal -90' }).max(90, { message: 'Latitude maksimal 90' }),
    lng: z.coerce.number().min(-180, { message: 'Longitude minimal -180' }).max(180, { message: 'Longitude maksimal 180' }),
  });
}
