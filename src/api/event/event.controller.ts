import { BadRequestException, Body, Controller, Get, NotFoundException, Post, Req, UploadedFile, UseGuards, UseInterceptors } from '@nestjs/common';
import { EventService } from './event.service';
import { ApiBearerAuth, ApiConsumes, ApiTags } from '@nestjs/swagger';
import { TransformResponseInterceptor } from 'src/common/interceptor/transform-response.interceptor';
import { AuthGuard } from 'src/common/guard/auth.guard';
import { ValidationPipe } from 'src/common/validation/validation.pipe';
import { EventValidation } from './event.validation';
import { GetDataEventsByMonthYear, RequestCheckInEvent, RequestCheckOutEvent } from './event.model';
import * as fs from 'fs';
import { fileUploadImageConfig } from 'src/common/uploading/file_upload_i.config';

@ApiBearerAuth()
@UseInterceptors(TransformResponseInterceptor)
@UseGuards(AuthGuard)
@Controller('event')
@ApiTags('Event')
export class EventController {
  constructor(private eventService: EventService) {}

  @Post('check-in-event')
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(fileUploadImageConfig('gambar', { folder: 'eviden-event' }))
  async checkInEvent(
    @Req() req: Request & { user?: { sub: number } },
    @UploadedFile() gambar: Express.Multer.File,
    @Body(new ValidationPipe(EventValidation.CHECK_IN)) body: RequestCheckInEvent,
  ) {
    try {
      const userId = req.user?.sub;
      if (!userId) throw new NotFoundException('User ID not found from token');
      if (gambar == null) throw new BadRequestException('Gambar wajib di isi');
      return await this.eventService.checkInEvent(userId, body, gambar);
    } catch (error) {
      if (gambar?.path != null) {
        fs.unlinkSync(gambar.path);
      }
      throw error;
    }
  }

  @Post('check-out-event')
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(fileUploadImageConfig('gambar', { folder: 'eviden-event' }))
  async checkOutEvent(
    @Req() req: Request & { user?: { sub: number } },
    @UploadedFile() gambar: Express.Multer.File,
    @Body(new ValidationPipe(EventValidation.CHECK_OUT)) body: RequestCheckOutEvent,
  ) {
    try {
      const userId = req.user?.sub;
      if (!userId) throw new NotFoundException('User ID not found from token');
      if (gambar == null) throw new BadRequestException('Gambar wajib di isi');
      return await this.eventService.checkOutEvent(body, gambar);
    } catch (error) {
      if (gambar?.path != null) {
        fs.unlinkSync(gambar.path);
      }
      throw error;
    }
  }

  @Post('get-data-by-month-year')
  @ApiConsumes('application/x-www-form-urlencoded')
  async getDataByMonthYear(
    @Req() req: Request & { user?: { sub: number } },
    @Body(new ValidationPipe(EventValidation.GET_BY_MONTH_YEAR)) body: GetDataEventsByMonthYear,
  ) {
    const userId = req.user?.sub;
    if (!userId) throw new NotFoundException('User ID not found from token');
    return await this.eventService.getDataByMonthYear(userId, body);
  }
}
