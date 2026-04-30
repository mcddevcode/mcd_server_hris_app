import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put, UseGuards, UseInterceptors } from '@nestjs/common';
import { ApiBearerAuth, ApiConsumes } from '@nestjs/swagger';
import { TransformResponseInterceptor } from 'src/common/interceptor/transform-response.interceptor';
import { UsersService } from './users.service';
import { ValidationPipe } from 'src/common/validation/validation.pipe';
import { UsersValidation } from './users.validation';
import { UsersCreateReq, UsersUpdateReq } from './users.model';
import { Roles } from 'src/common/config/role.decorator';
import { RoleEnum } from 'src/common/config/role.enum';
import { AuthGuard } from 'src/common/guard/auth.guard';

// @ApiBearerAuth()
// @Roles([RoleEnum.ADMIN, RoleEnum.HR])
// @UseGuards(AuthGuard)
@Controller('users')
@UseInterceptors(TransformResponseInterceptor)
export class UsersController {
  constructor(private usersService: UsersService) {}

  @Post('create')
  @ApiConsumes('application/x-www-form-urlencoded')
  async create(@Body(new ValidationPipe(UsersValidation.CREATE)) body: UsersCreateReq) {
    return await this.usersService.createUser(body);
  }

  @Put('update')
  @ApiConsumes('application/x-www-form-urlencoded')
  async update(@Body(new ValidationPipe(UsersValidation.UPDATE)) body: UsersUpdateReq) {
    return await this.usersService.update(body);
  }

  @Delete('delete/:id')
  @ApiConsumes('application/x-www-form-urlencoded')
  async delete(@Param('id', ParseIntPipe) id: number) {
    return await this.usersService.delete(id);
  }

  @Get()
  @ApiConsumes('application/x-www-form-urlencoded')
  async getAll() {
    return await this.usersService.getAll();
  }
}
