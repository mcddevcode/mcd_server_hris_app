import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/common/prisma/prisma.service';
import { haversineDistance } from 'src/utils/location.util';
import { ChecInQuery } from './office.model';

@Injectable()
export class OfficeService {
  private users = this.prisma.client.users;
  constructor(private prisma: PrismaService) {}

  async checkNearestOffice(userId: number, body: ChecInQuery) {
    // 1. Cari employee_id dari users
    const user = await this.prisma.users.findUnique({
      where: { id: userId },
      select: { employee_id: true },
    });

    if (!user || !user.employee_id) {
      throw new NotFoundException('Employee not found for this user');
    }

    // 2. Ambil semua kantor yang dimiliki employee
    const assignedOffices = await this.prisma.employee_offices.findMany({
      where: { employee_id: user.employee_id },
      include: { offices: true },
    });

    if (!assignedOffices.length) throw new NotFoundException('Kamu tidak terdaftar pada cabang manapun');

    // 3. Hitung kantor terdekat dalam radius
    let nearestOffice = null;
    let minDistance = Number.POSITIVE_INFINITY;

    for (const record of assignedOffices) {
      const office = record.offices;
      const { distance, isWithinRadius } = haversineDistance(body.lat, body.lng, Number(office.latitude), Number(office.longitude), 4000);

      if (isWithinRadius && distance < minDistance) {
        minDistance = distance;
        nearestOffice = {
          ...office,
          distance,
        };
      }
    }

    if (!nearestOffice) throw new NotFoundException('Kantor tidak dalam radius kamu');
    if (nearestOffice.distance > Number(nearestOffice.radius_m))
      throw new NotFoundException(`Kamu terlalu jauh dari kantor (${nearestOffice.distance.toFixed(2)} Meter)`);

    return nearestOffice;
  }
}
