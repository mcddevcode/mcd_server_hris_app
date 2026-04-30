import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/common/prisma/prisma.service';
import { GetDataByDate } from './payroll.model';

@Injectable()
export class PayrollService {
  private shifts = this.prismaService.client.shifts;
  private users = this.prismaService.client.users;

  constructor(private prismaService: PrismaService) {}

  async getDataByDate(userId: number, body: GetDataByDate) {
    const { end_date, start_date } = body;
    const data: Payroll[] = [
      {
        id: 1,
        date: new Date('2025-09-5'),
        total_earnings: 8_500_000,
        total_deductions: 750_000,
        detail_earnings: [
          { field: 'Basic Salary', total: 7_000_000 },
          { field: 'Transport Allowance', total: 500_000 },
          { field: 'Overtime', total: 500_000 },
          { field: 'Meal Allowance', total: 300_000 },
          { field: 'Performance Bonus', total: 200_000 },
        ],
        detail_deductions: [
          { field: 'BPJS Kesehatan', total: 200_000 },
          { field: 'BPJS Ketenagakerjaan', total: 150_000 },
          { field: 'Income Tax (PPh 21)', total: 400_000 },
        ],
      },
      {
        id: 2,
        date: new Date('2025-09-20'),
        total_earnings: 10_200_000,
        total_deductions: 1_000_000,
        detail_earnings: [
          { field: 'Basic Salary', total: 8_000_000 },
          { field: 'Transport Allowance', total: 700_000 },
          { field: 'Overtime', total: 600_000 },
          { field: 'Meal Allowance', total: 400_000 },
          { field: 'Performance Bonus', total: 500_000 },
        ],
        detail_deductions: [
          { field: 'BPJS Kesehatan', total: 250_000 },
          { field: 'BPJS Ketenagakerjaan', total: 200_000 },
          { field: 'Income Tax (PPh 21)', total: 550_000 },
        ],
      },
    ];

    return data;
  }
}

export interface Payroll {
  id: number; // ID unik karyawan
  date: Date;
  total_earnings: number;
  total_deductions: number;
  detail_earnings: PayrollDetail[];
  detail_deductions: PayrollDetail[];
}

export interface PayrollDetail {
  field: string;
  total: number;
}
