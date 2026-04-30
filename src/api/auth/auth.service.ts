import { Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from 'src/common/prisma/prisma.service';
import { HashingService } from 'src/common/hashing/hashing.service';
import { JwtService } from '@nestjs/jwt';
import { AuthLoginReq } from './auth.model';

@Injectable()
export class AuthService {
  private users = this.prismaService.client.users;
  constructor(
    private prismaService: PrismaService,
    private hashingService: HashingService,
    private jwtService: JwtService,
  ) {}

  async login(body: AuthLoginReq) {
    const { email, password } = body;
    const user = await this.users.findUnique({ where: { email } });
    if (!user) throw new NotFoundException('User not found');

    const isMatch = await this.hashingService.compare(password, user.password);
    if (!isMatch) throw new UnauthorizedException('Invalid password');

    // Cek jika sudah login dari device lain
    if (user.token) {
      throw new UnauthorizedException('You are already logged in from another device');
    }

    const payload = { sub: user.id, email: user.email, roles: user.role };
    const token = this.jwtService.sign(payload);

    await this.users.update({
      where: { id: user.id },
      data: { token },
    });

    return { token, email: user.email, role: user.role, id: user.id };
  }

  async logout(userId: number) {
    const user = await this.users.findUnique({ where: { id: userId } });
    if (!user) throw new NotFoundException('User not found');

    // Hapus token dari database
    await this.users.update({
      where: { id: userId },
      data: { token: null },
    });

    return { message: 'Logged out successfully' };
  }
}
