import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/common/prisma/prisma.service';
import { CreateEmployeeRequest, DeleteEmployee, GetByIdEmployee } from './employee.model';

@Injectable()
export class EmployeeService {
  private employee = this.prismaService.client.employees;
  private users = this.prismaService.client.users;
  constructor(private prismaService: PrismaService) {}

  async getMyProfile(userId: number) {
    const user = await this.users.findUnique({
      where: { id: userId },
      include: {
        employees: {
          include: {
            employee_addresses: true,
            employee_salaries: true,
            employee_positions: {
              include: {
                org_structures: { include: { parent: { include: { employee_positions: { include: { employees: true } } } } } },
              },
            },
          },
        },
      },
    });

    if (!user || !user.employees) {
      throw new NotFoundException('Employee not found for this user');
    }

    return user.employees;
  }
}
