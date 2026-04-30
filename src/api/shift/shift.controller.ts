import { Body, Controller, Get, NotFoundException, Post, Req, UseGuards, UseInterceptors } from '@nestjs/common';
import { ShiftService } from './shift.service';
import { TransformResponseInterceptor } from 'src/common/interceptor/transform-response.interceptor';
import { ApiBearerAuth, ApiConsumes } from '@nestjs/swagger';
import { ValidationPipe } from 'src/common/validation/validation.pipe';
import { ShiftValidation } from './shfit.validation';
import { CreateShiftDto } from './shift.model';
import { AuthGuard } from 'src/common/guard/auth.guard';

@ApiBearerAuth()
@UseGuards(AuthGuard)
@Controller('shift')
@UseInterceptors(TransformResponseInterceptor)
export class ShiftController {
  constructor(private shiftService: ShiftService) {}

  @Get('get-data')
  async getData() {
    return await this.shiftService.getData();
  }

  @Post('create-data')
  @ApiConsumes('application/x-www-form-urlencoded')
  async createData(@Body(new ValidationPipe(ShiftValidation.CREATE_SHIFT)) body: CreateShiftDto) {
    return await this.shiftService.createData(body);
  }
  @Get('get-my-data')
  @ApiConsumes('application/x-www-form-urlencoded')
  async getMyData(@Req() req: Request & { user?: { sub: number } }) {
    const userId = req.user?.sub;
    if (!userId) throw new NotFoundException('User ID not found from token');

    return await this.shiftService.getMyShift(userId);
  }
}
