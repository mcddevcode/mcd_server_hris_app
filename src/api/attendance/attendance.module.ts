import { Global, Module } from '@nestjs/common';
import { WinstonModule } from 'nest-winston';
import { AttendanceService } from './attendance.service';
import { AttendanceConttroller } from './attendance.controller';

@Module({
  imports: [],
  providers: [AttendanceService],
  exports: [],
  controllers: [AttendanceConttroller],
})
export class AttendanceModule {}
