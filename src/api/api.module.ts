import { Global, Module } from '@nestjs/common';
import { EmployeeModule } from './employee/employee.module';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { OfficeModule } from './office/office.module';
import { AttendanceModule } from './attendance/attendance.module';
import { EventModule } from './event/event.module';
import { ShiftModule } from './shift/shift.module';
import { EmployeeRequestModule } from './employee_request/employee_request.module';
import { PayrollModule } from './payroll/payroll.module';

@Global()
@Module({
  imports: [
    EmployeeModule,
    UsersModule,
    AuthModule,
    OfficeModule,
    AttendanceModule,
    EventModule,
    ShiftModule,
    EmployeeRequestModule,
    PayrollModule,
  ],
})
export class ApiModule {}
