import { Body, Controller, Delete, Get, NotFoundException, Param, ParseIntPipe, Post, Put, Req, UseGuards, UseInterceptors } from '@nestjs/common';
import { ApiBearerAuth, ApiConsumes } from '@nestjs/swagger';
import { TransformResponseInterceptor } from 'src/common/interceptor/transform-response.interceptor';
import { ValidationPipe } from 'src/common/validation/validation.pipe';
import { AuthService } from './auth.service';
import { AuthValidation } from './auth.validation';
import { AuthLoginReq } from './auth.model';
import { AuthGuard } from 'src/common/guard/auth.guard';
import { SkipAuth } from 'src/common/decorator/public.decorator';

@Controller('auth')
@UseInterceptors(TransformResponseInterceptor)
export class AuthController {
  constructor(private authService: AuthService) {}

  @SkipAuth()
  @Post('login')
  @ApiConsumes('application/x-www-form-urlencoded')
  async login(@Body(new ValidationPipe(AuthValidation.LOGIN)) body: AuthLoginReq) {
    return await this.authService.login(body);
  }

  @Post('logout')
  @UseGuards(AuthGuard)
  @ApiBearerAuth()
  async logout(@Req() req: Request & { user?: { sub: number } }) {
    const userId = req.user?.sub;

    if (!userId) throw new NotFoundException('User ID not found from token'); // atau UnauthorizedException

    return this.authService.logout(userId);
  }
}
