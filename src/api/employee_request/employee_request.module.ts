import { Module } from '@nestjs/common';
import { EmployeeRequestService } from './employee_request.service';
import { EmployeeRequestController } from './employee_request.controller';

@Module({
  imports: [],
  providers: [EmployeeRequestService],
  exports: [],
  controllers: [EmployeeRequestController],
})
export class EmployeeRequestModule {}
