import { BadRequestException, Body, Controller, Get, NotFoundException, Post, Req, UploadedFile, UseGuards, UseInterceptors } from '@nestjs/common';
import { ApiBearerAuth, ApiConsumes, ApiTags } from '@nestjs/swagger';
import { AuthGuard } from 'src/common/guard/auth.guard';
import { TransformResponseInterceptor } from 'src/common/interceptor/transform-response.interceptor';
import { AttendanceService } from './attendance.service';
import { fileUploadImageConfig } from 'src/common/uploading/file_upload_i.config';
import { ValidationPipe } from 'src/common/validation/validation.pipe';
import * as fs from 'fs';
import { CheckInOutProccess, GetDataCheckinByMonthYear } from './attendance.model';
import { CheckInProccessValidation } from './attendance.validation';

@UseInterceptors(TransformResponseInterceptor)
@ApiBearerAuth()
@UseGuards(AuthGuard)
@ApiTags('Attendance')
@Controller('attendance')
export class AttendanceConttroller {
  constructor(private attendanceService: AttendanceService) {}

  @Post('check-in')
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(fileUploadImageConfig('gambar', { folder: 'eviden-checkin' }))
  async checkInProccess(
    @Req() req: Request & { user?: { sub: number } },
    @UploadedFile() gambar: Express.Multer.File,
    @Body(new ValidationPipe(CheckInProccessValidation.CHECK_IN_OUT)) body: CheckInOutProccess,
  ) {
    try {
      const userId = req.user?.sub;
      if (!userId) throw new NotFoundException('User ID not found from token');
      if (gambar == null) throw new BadRequestException('Gambar wajib di isi');
      return await this.attendanceService.checkInProccess(userId, gambar, body);
    } catch (error) {
      if (gambar?.path != null) {
        fs.unlinkSync(gambar.path);
      }
      throw error;
    }
  }

  @Post('check-out')
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(fileUploadImageConfig('gambar', { folder: 'eviden-checkout' }))
  async checkOutProccess(
    @Req() req: Request & { user?: { sub: number } },
    @UploadedFile() gambar: Express.Multer.File,
    @Body(new ValidationPipe(CheckInProccessValidation.CHECK_IN_OUT)) body: CheckInOutProccess,
  ) {
    try {
      const userId = req.user?.sub;
      if (!userId) throw new NotFoundException('User ID not found from token');
      if (gambar == null) throw new BadRequestException('Gambar wajib di isi');
      return await this.attendanceService.checkOutProccess(userId, gambar, body);
    } catch (error) {
      if (gambar?.path != null) {
        fs.unlinkSync(gambar.path);
      }
      throw error;
    }
  }

  @Get('get-last-check-in-out')
  async getLastCheckInOut(@Req() req: Request & { user?: { sub: number } }) {
    const userId = req.user?.sub;
    if (!userId) throw new NotFoundException('User ID not found from token');
    return await this.attendanceService.getLastCheckInOut(userId);
  }

  @Post('get-data-by-month-year')
  @ApiConsumes('application/x-www-form-urlencoded')
  async getDataByMonthYear(
    @Req() req: Request & { user?: { sub: number } },
    @Body(new ValidationPipe(CheckInProccessValidation.GET_BY_MONTH_YEAR)) body: GetDataCheckinByMonthYear,
  ) {
    const userId = req.user?.sub;
    if (!userId) throw new NotFoundException('User ID not found from token');
    return await this.attendanceService.getDataByMonthYear(userId, body);
  }
}
