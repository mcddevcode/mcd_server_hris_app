import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/common/prisma/prisma.service';
import { GetDataEventsByMonthYear, RequestCheckInEvent, RequestCheckOutEvent } from './event.model';

@Injectable()
export class EventService {
  private users = this.prismaService.client.users;
  private event_logs = this.prismaService.client.event_logs;
  constructor(private prismaService: PrismaService) {}

  async checkInEvent(userId: number, body: RequestCheckInEvent, gambar: Express.Multer.File) {
    const { lat, lng, description, name } = body;

    const user = await this.users.findUnique({
      where: { id: userId },
      select: { employee_id: true },
    });

    if (!user || !user.employee_id) {
      throw new NotFoundException('Employee not found for this user');
    }
    return await this.event_logs.create({
      data: {
        employee_id: user.employee_id,
        latitude_in: lat,
        longitude_in: lng,
        description,
        status: 'NOT_YET',
        start_time: new Date(),
        name,
        eviden_in: gambar.path,
      },
    });
  }

  async checkOutEvent(body: RequestCheckOutEvent, gambar: Express.Multer.File) {
    const { lat, lng, reason, id } = body;
    const result = await this.event_logs.findFirst({ where: { id } });
    if (!result) {
      throw new NotFoundException('Data not found');
    }

    return await this.event_logs.update({
      where: { id },
      data: {
        latitude_out: lat,
        longitude_out: lng,
        status: 'WAITING',
        end_time: new Date(),
        reason,
        eviden_out: gambar.path,
      },
    });
  }

  async getDataByMonthYear(userId: number, body: GetDataEventsByMonthYear) {
    const { month, year } = body;
    const user = await this.users.findUnique({
      where: { id: userId },
      select: { employee_id: true },
    });
    if (!user || !user.employee_id) {
      throw new NotFoundException('Employee not found for this user');
    }

    const startDate = new Date(year, month - 1, 1, 0, 0, 0); // awal bulan
    const endDate = new Date(year, month, 0, 23, 59, 59, 999); // akhir bulan

    const logs = await this.event_logs.findMany({
      where: {
        employee_id: user.employee_id,
        start_time: {
          gte: startDate,
          lte: endDate,
        },
      },
      orderBy: {
        start_time: 'desc',
      },
    });

    return logs;
  }
}
