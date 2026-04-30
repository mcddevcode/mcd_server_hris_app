import { Body, Controller, Delete, Get, Post, Req, UseGuards, UseInterceptors } from '@nestjs/common';
import { TransformResponseInterceptor } from 'src/common/interceptor/transform-response.interceptor';
import { EmployeeService } from './employee.service';
import { Roles } from 'src/common/config/role.decorator';
import { RoleEnum } from 'src/common/config/role.enum';
import { ApiBearerAuth, ApiConsumes } from '@nestjs/swagger';
import { ValidationPipe } from 'src/common/validation/validation.pipe';
import { CreateEmployeeRequest, DeleteEmployee, GetByIdEmployee } from './employee.model';
import { EmployeeValidation } from './employee.validation';
import { AuthGuard } from 'src/common/guard/auth.guard';

@ApiBearerAuth()
@UseInterceptors(TransformResponseInterceptor)
@UseGuards(AuthGuard)
@Controller('employee')
export class EmployeeController {
  constructor(private employeeService: EmployeeService) {}

  @Get('get-my-profile')
  @Roles([RoleEnum.ADMIN, RoleEnum.USER, RoleEnum.HR])
  @ApiConsumes('application/x-www-form-urlencoded')
  async getMyProfile(@Req() req: Request & { user?: { sub: number } }) {
    const userId = req.user?.sub;
    if (!userId) throw new Error('User ID not found from token'); // atau UnauthorizedException

    return await this.employeeService.getMyProfile(userId);
  }
}
