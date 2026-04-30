import { ApiProperty } from '@nestjs/swagger';

export class CheckInOutProccess {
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
}

export class GetDataCheckinByMonthYear {
  @ApiProperty({ type: 'number', default: 7, required: true })
  month: number;
  @ApiProperty({ type: 'number', default: 2025, required: true })
  year: number;
}
