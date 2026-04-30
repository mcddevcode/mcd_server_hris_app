import { ApiProperty } from '@nestjs/swagger';

export class ChecInQuery {
  @ApiProperty({
    description: 'Latitude posisi user',
    example: -7.962325,
    minimum: -90,
    maximum: 90,
    required: true,
  })
  lat: number;

  @ApiProperty({
    description: 'Longitude posisi user',
    example: 112.635216,
    minimum: -180,
    maximum: 180,
    required: true,
  })
  lng: number;
}
