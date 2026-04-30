import { Body, Controller, Delete, Get, NotFoundException, Post, Req, UseGuards, UseInterceptors } from '@nestjs/common';
import { TransformResponseInterceptor } from 'src/common/interceptor/transform-response.interceptor';
import { Roles } from 'src/common/config/role.decorator';
import { RoleEnum } from 'src/common/config/role.enum';
import { ApiBearerAuth, ApiConsumes } from '@nestjs/swagger';
import { ValidationPipe } from 'src/common/validation/validation.pipe';
import { AuthGuard } from 'src/common/guard/auth.guard';
import { OfficeService } from './office.service';
import { ChecInQuery } from './office.model';
import { CheckInValidation } from './office.validation';

@ApiBearerAuth()
@UseInterceptors(TransformResponseInterceptor)
@Controller('office')
@UseGuards(AuthGuard)
export class OfficeController {
  constructor(private officeService: OfficeService) {}

  @Post('check-the-nearest-office')
  @Roles([RoleEnum.ADMIN, RoleEnum.USER, RoleEnum.HR])
  @ApiConsumes('application/x-www-form-urlencoded')
  async checkNearestOffice(@Req() req: Request & { user?: { sub: number } }, @Body(new ValidationPipe(CheckInValidation.CHECK_IN)) body: ChecInQuery) {
    const userId = req.user?.sub;
    if (!userId) throw new NotFoundException('User ID not found from token'); // atau UnauthorizedException
    return await this.officeService.checkNearestOffice(userId, body);
  }
}
