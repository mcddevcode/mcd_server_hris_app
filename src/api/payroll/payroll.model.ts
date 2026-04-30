import { ApiProperty } from '@nestjs/swagger';

export class GetDataByDate {
  @ApiProperty({
    description: 'Tanggal dalam format ISO (YYYY-MM-DDTHH:mm:ss.sssZ)',
    required: false,
    example: '2025-06-01T00:00:00.000Z',
    nullable: true,
    type: String,
  })
  start_date?: string | null;
  @ApiProperty({
    description: 'Tanggal dalam format ISO (YYYY-MM-DDTHH:mm:ss.sssZ)',
    required: false,
    example: '2025-07-01T00:00:00.000Z',
    nullable: true,
    type: String,
  })
  end_date?: string | null;
}
