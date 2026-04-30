import { Body, Controller, Get, NotFoundException, Post, Req, UseGuards, UseInterceptors } from '@nestjs/common';
import { ApiBearerAuth, ApiConsumes, ApiTags } from '@nestjs/swagger';
import { AuthGuard } from 'src/common/guard/auth.guard';
import { TransformResponseInterceptor } from 'src/common/interceptor/transform-response.interceptor';
import { EmployeeRequestService } from './employee_request.service';
import { ValidationPipe } from 'src/common/validation/validation.pipe';
import { EditContactInformation, EditPersonalInformation } from './employee_request.model';
import { EmployeeRequestValidation } from './employee_request.validation';

@ApiBearerAuth()
@UseInterceptors(TransformResponseInterceptor)
@UseGuards(AuthGuard)
@Controller('employee_request')
@ApiTags('Employee Request')
export class EmployeeRequestController {
  constructor(private employeeRequestService: EmployeeRequestService) {}

  @Get()
  async getData() {
    return await this.employeeRequestService.getData();
  }

  @Post('edit-personal-information')
  @ApiConsumes('application/x-www-form-urlencoded')
  async editPersonalInformation(
    @Req() req: Request & { user?: { sub: number } },
    @Body(new ValidationPipe(EmployeeRequestValidation.EDIT_PERSONAL_INFORMATION)) body: EditPersonalInformation,
  ) {
    const userId = req.user?.sub;
    if (!userId) throw new NotFoundException('User ID not found from token');
    return await this.employeeRequestService.editPersonalInformation(userId, body);
  }

  @Post('edit-contact-information')
  @ApiConsumes('application/x-www-form-urlencoded')
  async editContactInformation(
    @Req() req: Request & { user?: { sub: number } },
    @Body(new ValidationPipe(EmployeeRequestValidation.EDIT_PERSONAL_INFORMATION)) body: EditContactInformation,
  ) {
    const userId = req.user?.sub;
    if (!userId) throw new NotFoundException('User ID not found from token');
    return await this.employeeRequestService.editContactInformation(userId, body);
  }

  @Get('get-last-request')
  @ApiConsumes('application/x-www-form-urlencoded')
  async getLastRequest(@Req() req: Request & { user?: { sub: number } }) {
    const userId = req.user?.sub;
    if (!userId) throw new NotFoundException('User ID not found from token');
    return await this.employeeRequestService.getLastRequest(userId);
  }
}
