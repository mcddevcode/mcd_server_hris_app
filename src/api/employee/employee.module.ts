import { Global, Module } from '@nestjs/common';
import { WinstonModule } from 'nest-winston';
import { EmployeeService } from './employee.service';
import { EmployeeController } from './employee.controller';

@Module({
  imports: [],
  providers: [EmployeeService],
  exports: [],
  controllers: [EmployeeController],
})
export class EmployeeModule {}
