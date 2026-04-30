import { CanActivate, ExecutionContext, Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService, TokenExpiredError } from '@nestjs/jwt';
import { Request } from 'express';
import { JWT_CONST } from '../config/constant';
import { UserPayload } from './user.payload';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY } from '../config/role.decorator';
import { RoleEnum } from '../config/role.enum';
import { WINSTON_MODULE_PROVIDER } from 'nest-winston';
import { Logger } from 'winston';
import { PrismaService } from '../prisma/prisma.service';
import { IS_SKIP_AUTH_KEY } from '../decorator/public.decorator';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private jwtService: JwtService,
    private reflector: Reflector,
    @Inject(WINSTON_MODULE_PROVIDER) private readonly logger: Logger,
    private prisma: PrismaService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_SKIP_AUTH_KEY, [context.getHandler(), context.getClass()]);

    if (isPublic) return true;
    const request = context.switchToHttp().getRequest<Request & { user?: UserPayload }>();

    const token = this.extractTokenFromHeader(request);
    if (!token) throw new UnauthorizedException('Invalid token');

    // Ambil role yang dibutuhkan dari decorator @Roles()
    const requiredRoles = this.reflector.getAllAndOverride<RoleEnum[]>(ROLES_KEY, [context.getHandler(), context.getClass()]);

    try {
      const payload = await this.jwtService.verifyAsync<UserPayload>(token, {
        secret: JWT_CONST.secret,
      });
      request.user = payload;
      // ⬇️ Tambahan validasi token di DB
      const user = await this.prisma.client.users.findUnique({
        where: { id: payload.sub },
      });

      if (!user || user.token !== token) {
        throw new UnauthorizedException('Token tidak valid atau sudah logout');
      }
    } catch (error) {
      if (error instanceof TokenExpiredError) {
        throw new UnauthorizedException('Token has expired');
      } else {
        throw error;
      }
    }

    // Jika tidak butuh role khusus, izinkan saja
    if (!requiredRoles || requiredRoles.length === 0) return true;

    // Cek apakah role user sesuai
    if (requiredRoles.some((role) => request.user.roles.includes(role))) {
      return true;
    }

    this.logger.error('LIMITED BY ROLE');
    return false;
  }

  private extractTokenFromHeader(request: Request): string | undefined {
    const [type, token] = request.headers.authorization?.split(' ') ?? [];
    return type === 'Bearer' ? token : undefined;
  }
}
