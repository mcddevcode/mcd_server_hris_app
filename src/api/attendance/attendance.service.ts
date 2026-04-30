import { Body, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/common/prisma/prisma.service';
import { CheckInOutProccess, GetDataCheckinByMonthYear } from './attendance.model';
import { haversineDistance } from 'src/utils/location.util';
import moment from 'moment';
@Injectable()
export class AttendanceService {
  private offices = this.prismaService.client.offices;
  private geo_locations = this.prismaService.client.geo_locations;
  private attendance_logs = this.prismaService.client.attendance_logs;
  private users = this.prismaService.client.users;
  constructor(private prismaService: PrismaService) {}

  async checkInProccess(userId: number, gambar: Express.Multer.File, body: CheckInOutProccess) {
    return await this.checkInOutProccess(userId, gambar, body, 'IN');
  }

  async checkOutProccess(userId: number, gambar: Express.Multer.File, body: CheckInOutProccess) {
    return await this.checkInOutProccess(userId, gambar, body, 'OUT');
  }

  private async checkInOutProccess(userId: number, gambar: Express.Multer.File, body: CheckInOutProccess, inOut: any) {
    const { lat, lng } = body;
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

    let nearestOffice = null;
    let minDistance = Number.POSITIVE_INFINITY;
    const assignedOffices = await this.offices.findMany();

    for (const office of assignedOffices) {
      const { distance, isWithinRadius } = haversineDistance(lat, lng, Number(office.latitude), Number(office.longitude), office.radius_m);
      if (isWithinRadius && distance < minDistance) {
        minDistance = distance;
        nearestOffice = {
          ...office,
          distance,
        };
      }
    }

    const shifts = employees.shifts;

    if (inOut == 'IN') {
      const shiftStart = moment(shifts.start_time); // ini dari DB, misalnya 1970-01-01T08:00:00.000Z
      const todayShiftStart = moment().startOf('day').hour(shiftStart.hour()).minute(shiftStart.minute()).second(shiftStart.second());
      const now = moment();

      let statusIn: any;
      if (now.isAfter(todayShiftStart)) {
        const lateDuration = moment.duration(now.diff(todayShiftStart));
        const hoursLate = Math.floor(lateDuration.asHours());
        const minutesLate = lateDuration.minutes();
        console.log(`Terlambat ${hoursLate} jam ${minutesLate} menit`);
        statusIn = 'LATE';
      } else {
        statusIn = 'PRESENT';
        console.log('Tepat waktu');
      }

      const resultGeolocation = await this.geo_locations.create({
        data: { latitude: lat, longitude: lng, radius_in_meters: nearestOffice != null ? nearestOffice.distance : null },
      });
      return await this.attendance_logs.create({
        data: {
          shift_id: shifts.id,
          employee_id: user.employee_id,
          eviden_in: gambar.path,
          method_in: 'MOBILE',
          geo_location_in_id: resultGeolocation.id,
          log_time_in: new Date(),
          status_in: statusIn,
          office_id_in: nearestOffice != null ? nearestOffice.id : null,
        },
        include: { geo_location_in: true, office_in: true },
      });
    } else {
      const now = moment();
      // Waktu mulai hari ini pukul 00:00
      const startOfToday = new Date();
      startOfToday.setHours(0, 0, 0, 0);

      // Waktu akhir hari ini pukul 23:59:59.999
      const endOfToday = new Date();
      endOfToday.setHours(23, 59, 59, 999);
      const resultCheckLastIn = await this.attendance_logs.findFirst({
        where: {
          employee_id: user.employee_id,
          log_time_in: {
            gte: startOfToday,
            lte: endOfToday,
          },
        },
        orderBy: {
          log_time_in: 'desc',
        },
      });
      if (!resultCheckLastIn) throw new NotFoundException('Ada masalah pada saat check out');

      const resultGeolocation = await this.geo_locations.create({
        data: { latitude: lat, longitude: lng, radius_in_meters: nearestOffice != null ? nearestOffice.distance : null },
      });

      // Gabungkan tanggal hari ini dengan end_time shift
      const shiftEnd = moment(shifts.end_time); // ini dari DB, misalnya 1970-01-01T08:00:00.000Z
      const todayShiftEnd = moment().startOf('day').hour(shiftEnd.hour()).minute(shiftEnd.minute()).second(shiftEnd.second());

      let statusOut: any;
      // Cek apakah sekarang lewat dari end_time
      if (now.isAfter(todayShiftEnd)) {
        const lateDuration = moment.duration(now.diff(todayShiftEnd));
        const hoursLate = Math.floor(lateDuration.asHours());
        const minutesLate = lateDuration.minutes();
        console.log(`Overtime ${hoursLate} jam ${minutesLate} menit`);
        statusOut = 'OVERTIME';
      } else {
        statusOut = 'ON_TIME_OUT';
        console.log('Tepat waktu');
      }

      return await this.attendance_logs.update({
        where: { id: resultCheckLastIn.id },
        data: {
          method_out: 'MOBILE',
          status_out: statusOut,
          eviden_out: gambar.path,
          geo_location_out_id: resultGeolocation.id,
          log_time_out: new Date(),
          office_id_out: nearestOffice != null ? nearestOffice.id : null,
        },
        include: { geo_location_out: true, office_out: true },
      });
    }
  }

  async getLastCheckInOut(userId: number) {
    const user = await this.users.findUnique({
      where: { id: userId },
      select: { employee_id: true },
    });

    if (!user || !user.employee_id) {
      throw new NotFoundException('Employee not found for this user');
    }

    const now = new Date();
    // Waktu mulai hari ini pukul 00:00
    const startOfToday = new Date(now);
    startOfToday.setHours(0, 0, 0, 0);

    // Waktu akhir hari ini pukul 23:59:59.999
    const endOfToday = new Date(now);
    endOfToday.setHours(23, 59, 59, 999);
    const resultCheckLastIn = await this.attendance_logs.findFirst({
      where: {
        employee_id: user.employee_id,
        log_time_in: {
          gte: startOfToday,
          lte: endOfToday,
        },
      },
      orderBy: {
        log_time_in: 'desc',
      },
    });

    return resultCheckLastIn;
  }

  async getDataByMonthYear(userId: number, body: GetDataCheckinByMonthYear) {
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

    const logs = await this.attendance_logs.findMany({
      where: {
        employee_id: user.employee_id,
        log_time_in: {
          gte: startDate,
          lte: endDate,
        },
      },
      orderBy: {
        log_time_in: 'desc',
      },
      include: {
        office_in: true,
        office_out: true,
      },
    });

    return logs;
  }
}
