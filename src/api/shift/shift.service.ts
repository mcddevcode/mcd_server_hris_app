import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/common/prisma/prisma.service';
import { CreateShiftDto } from './shift.model';

@Injectable()
export class ShiftService {
  private shifts = this.prismaService.client.shifts;
  private users = this.prismaService.client.users;

  constructor(private prismaService: PrismaService) {}

  async getData() {
    return await this.shifts.findMany();
  }

  async getMyShift(userId: number) {
    const user = await this.users.findUnique({
      where: { id: userId },
      include: { employees: { include: { shifts: true } } },
    });
    if (!user || !user.employee_id) {
      throw new NotFoundException('Employee not found for this user');
    }

    const employees = user.employees;
    if (!employees.shifts?.start_time || !employees.shifts?.end_time) {
      throw new NotFoundException('Shift not found for this employee');
    }

    return employees.shifts;
  }

  async createData(body: CreateShiftDto) {
    const defaultStart = new Date('1970-01-01T08:00:00Z');
    const defaultEnd = new Date('1970-01-01T17:00:00Z');

    return await this.shifts.create({
      data: {
        name: body.name,
        start_time: body.start_time ? new Date(`1970-01-01T${body.start_time}`) : defaultStart,
        end_time: body.end_time ? new Date(`1970-01-01T${body.end_time}`) : defaultEnd,
        description: body.description,
      },
    });
  }
}
