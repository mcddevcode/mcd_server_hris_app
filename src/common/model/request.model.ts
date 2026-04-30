import { ApiProperty } from '@nestjs/swagger';
import { z, ZodType } from 'zod';

export class RequestGetModel {
  @ApiProperty({ required: false, type: 'number' })
  skip?: number;
  @ApiProperty({ required: false, type: 'number' })
  take?: number;
}

export class RequestValidation {
  static readonly GET: ZodType = z.object({
    skip: z.optional(z.coerce.number()),
    take: z.optional(z.coerce.number()),
  });
}
