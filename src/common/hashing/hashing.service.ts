import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class HashingService {
  private readonly pepper: string;

  constructor(private readonly configService: ConfigService) {
    this.pepper = this.configService.get<string>('PASSWORD_PEPPER') || '';
  }

  async hash(password: string): Promise<string> {
    const peppered = password + this.pepper;
    return bcrypt.hash(peppered, 12);
  }

  async compare(password: string, hashed: string): Promise<boolean> {
    const peppered = password + this.pepper;
    return bcrypt.compare(peppered, hashed);
  }
}
