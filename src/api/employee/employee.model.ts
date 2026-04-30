import { ApiProperty } from '@nestjs/swagger';

export class CreateEmployeeRequest {
  @ApiProperty({ required: true, maxLength: 200, default: 'Dary Kusuma' })
  name: string;
  @ApiProperty({ required: true, maxLength: 100, default: 'Mobile Developer' })
  unit: string;
}

export class DeleteEmployee {
  @ApiProperty({ required: true, default: 1 })
  id: number;
}

export class GetByIdEmployee {
  @ApiProperty({ required: true, default: 1 })
  id: number;
}
