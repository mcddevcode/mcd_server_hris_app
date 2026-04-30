import { ApiProperty } from '@nestjs/swagger';

export class CreateShiftDto {
  @ApiProperty({
    description: 'Nama shift',
    example: 'Shift Pagi',
    required: false,
    maxLength: 100,
  })
  name?: string;

  @ApiProperty({
    description: 'Jam mulai shift (format HH:mm:ss)',
    example: '08:00:00',
    required: false,
  })
  start_time?: string;

  @ApiProperty({
    description: 'Jam selesai shift (format HH:mm:ss)',
    example: '17:00:00',
    required: false,
  })
  end_time?: string;

  @ApiProperty({
    description: 'Deskripsi shift',
    example: 'Shift pagi mulai jam 8 sampai jam 5',
    required: false,
  })
  description?: string;
}
