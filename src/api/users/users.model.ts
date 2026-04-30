import { ApiProperty } from '@nestjs/swagger';

export class UsersCreateReq {
  @ApiProperty({ required: true, minLength: 1, default: 'test@gmail.com' })
  email: string;
  @ApiProperty({ required: true, minLength: 1, default: 'Dary Kusuma Hardian' })
  full_name: string;
  @ApiProperty({ required: true, minLength: 1, default: '12345678' })
  password: string;
  @ApiProperty({
    required: false,
    enum: ['ADMIN', 'HR', 'USER'],
    default: 'USER',
    description: 'Peran user, menggunakan enum UserRole dari Prisma',
  })
  role?: 'ADMIN' | 'HR' | 'USER';
}
export class UsersUpdateReq {
  @ApiProperty({ required: false, minLength: 1, default: 1 })
  id: number;
  @ApiProperty({ required: false, minLength: 1, default: 'test@gmail.com' })
  email?: string;
  @ApiProperty({ required: false, minLength: 1, default: 'Dary Kusuma Hardian' })
  full_name?: string;
  @ApiProperty({ required: false, minLength: 1, default: '12345678' })
  password?: string;
  @ApiProperty({
    required: false,
    enum: ['ADMIN', 'HR', 'USER'],
    default: 'USER',
    description: 'Peran user, menggunakan enum UserRole dari Prisma',
  })
  role?: 'ADMIN' | 'HR' | 'USER';
}
