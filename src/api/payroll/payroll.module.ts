import { Module } from '@nestjs/common';
import { PayrollController } from './payroll.controller';
import { PayrollService } from './payroll.service';

@Module({
  imports: [],
  providers: [PayrollService],
  exports: [],
  controllers: [PayrollController],
})
export class PayrollModule {}
