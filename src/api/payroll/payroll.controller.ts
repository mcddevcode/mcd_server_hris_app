import { Body, Controller, Get, NotFoundException, Post, Req, UseGuards, UseInterceptors } from '@nestjs/common';
import { PayrollService } from './payroll.service';
import { TransformResponseInterceptor } from 'src/common/interceptor/transform-response.interceptor';
import { ApiBearerAuth, ApiConsumes } from '@nestjs/swagger';
import { ValidationPipe } from 'src/common/validation/validation.pipe';
import { PayrollValidation } from './payroll.validation';
import { GetDataByDate } from './payroll.model';
import { AuthGuard } from 'src/common/guard/auth.guard';

@ApiBearerAuth()
@UseGuards(AuthGuard)
@Controller('payroll')
@UseInterceptors(TransformResponseInterceptor)
export class PayrollController {
  constructor(private payrollService: PayrollService) {}

  @Post('get-data-by-date')
  @ApiConsumes('application/x-www-form-urlencoded')
  async getDataByDate(
    @Req() req: Request & { user?: { sub: number } },
    @Body(new ValidationPipe(PayrollValidation.GET_DATA_BY_DATE)) body: GetDataByDate,
  ) {
    const userId = req.user?.sub;
    if (!userId) throw new NotFoundException('User ID not found from token');
    return await this.payrollService.getDataByDate(userId, body);
  }
}
