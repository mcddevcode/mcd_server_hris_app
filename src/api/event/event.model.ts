import { ApiProperty } from '@nestjs/swagger';

export class RequestCheckInEvent {
  @ApiProperty({ type: 'string', format: 'binary', required: true })
  gambar: any;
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
  @ApiProperty({ type: 'string', default: '', minLength: 1, required: false, format: 'textarea' })
  description?: string;
  @ApiProperty({ type: 'string', default: 'Event 1', minLength: 1, required: true })
  name: string;
}

export class RequestCheckOutEvent {
  @ApiProperty({ required: true, default: 1 })
  id: number;
  @ApiProperty({ type: 'string', format: 'binary', required: true })
  gambar: any;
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
  @ApiProperty({ type: 'string', default: '', required: false, format: 'textarea' })
  reason?: string;
}

export class GetDataEventsByMonthYear {
  @ApiProperty({ type: 'number', default: 7, required: true })
  month: number;
  @ApiProperty({ type: 'number', default: 2025, required: true })
  year: number;
}
