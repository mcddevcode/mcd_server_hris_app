import { ApiProperty } from '@nestjs/swagger';

export class EditPersonalInformation {
  @ApiProperty({
    required: false,
    nullable: true,
    default: '',
  })
  full_name: string | null;
  @ApiProperty({
    required: false,
    nullable: true,
    default: '',
  })
  nik: string | null;
  @ApiProperty({
    required: false,
    nullable: true,
    default: 'Islam',
  })
  religion: string | null;
  @ApiProperty({
    required: false,
    nullable: true,
    enum: ['SINGLE', 'MARRIED', 'DIVORCED', 'WIDOW'],
    default: 'SINGLE',
  })
  marital_status?: string | null | any;
  @ApiProperty({
    required: false,
    nullable: true,
    enum: ['F', 'M'],
    default: 'F',
  })
  gender?: string | null | any;
  @ApiProperty({
    description: 'Tanggal lahir dalam format ISO (YYYY-MM-DDTHH:mm:ss.sssZ)',
    required: false,
    example: '1990-01-01T00:00:00.000Z',
    nullable: true,
    type: String,
  })
  birth_date?: string | null;
  @ApiProperty({
    required: false,
    nullable: true,
    type: Number,
    example: 2,
    description: 'Jumlah anak',
  })
  number_of_children?: number | null;
  @ApiProperty({
    required: false,
    nullable: true,
    type: Number,
    example: 3,
    description: 'Jumlah saudara kandung',
  })
  number_of_siblings?: number | null;
}

export class EditContactInformation {
  @ApiProperty({
    required: false,
    nullable: true,
    default: '',
  })
  email: string | null;
  @ApiProperty({
    required: false,
    nullable: true,
    default: '',
  })
  phone_number: string | null;
  @ApiProperty({
    required: false,
    nullable: true,
    default: '',
  })
  emergency_contact_name: string | null;
  @ApiProperty({
    required: false,
    nullable: true,
    default: '',
  })
  emergency_contact_phone: string | null;
}
