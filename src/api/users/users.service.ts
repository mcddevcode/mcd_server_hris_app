import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/common/prisma/prisma.service';
import { UsersCreateReq, UsersUpdateReq } from './users.model';
import { HashingService } from 'src/common/hashing/hashing.service';

@Injectable()
export class UsersService {
  private users = this.prismaService.client.users;
  constructor(
    private prismaService: PrismaService,
    private hashingService: HashingService,
  ) {}

  async getAll() {
    return await this.users.findMany({});
  }

  async delete(id: number) {
    const existing = await this.users.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException('Data Not Found');

    return await this.users.delete({ where: { id } });
  }

  async createUser(body: UsersCreateReq) {
    const { email, full_name, password, role } = body;

    return await this.users.create({
      data: {
        email,
        full_name,
        password: await this.hashingService.hash(password),
        role: role,
      },
    });
  }

  async update(body: UsersUpdateReq) {
    const { email, full_name, password, role, id } = body;
    const existing = await this.users.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException('Data Not Found');
    const dataToUpdate: any = {
      email,
      full_name,
      role,
    };

    if (password) {
      dataToUpdate.password = await this.hashingService.hash(password);
    }

    return await this.users.update({
      where: { id },
      data: dataToUpdate,
    });
  }
}
