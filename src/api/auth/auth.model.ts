import { ApiProperty } from '@nestjs/swagger';

export class AuthLoginReq {
  @ApiProperty({ required: true, minLength: 1, default: 'darykusuma@gmail.com' })
  email: string;
  @ApiProperty({ required: true, minLength: 1, default: '12345678' })
  password: string;
}
