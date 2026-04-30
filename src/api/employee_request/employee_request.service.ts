import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/common/prisma/prisma.service';
import { EditContactInformation, EditPersonalInformation } from './employee_request.model';

@Injectable()
export class EmployeeRequestService {
  private employees_request = this.prismaService.client.employees_request;
  constructor(private prismaService: PrismaService) {}

  async getData() {
    return await this.employees_request.findMany();
  }

  async editPersonalInformation(userId: number, body: EditPersonalInformation) {
    const { nik, religion, birth_date, full_name, marital_status, gender, number_of_children, number_of_siblings } = body;
    const result = await this.employees_request.findFirst({ where: { user_id: userId, status: 'WAITING' } });

    if (result) {
      return await this.employees_request.update({
        where: { id: result.id },
        data: {
          request_date: new Date(),
          full_name: full_name,
          nik_ktp: nik,
          religion: religion,
          birth_date: birth_date,
          marital_status: marital_status,
          gender: gender,
          number_of_children: number_of_children,
          number_of_siblings: number_of_siblings,
          notification: {
            update: { is_read: false },
          },
        },
      });
    } else {
      return await this.employees_request.create({
        data: {
          request_date: new Date(),
          user_id: userId,
          full_name: full_name,
          nik_ktp: nik,
          status: 'WAITING',
          religion: religion,
          birth_date: birth_date,
          marital_status: marital_status,
          gender: gender,
          number_of_children: number_of_children,
          number_of_siblings: number_of_siblings,
          notification: {
            create: {
              is_read: false,
              message: 'Request perubahan data employee',
              user_id: userId,
            },
          },
        },
      });
    }
  }

  async editContactInformation(userId: number, body: EditContactInformation) {
    const { email, phone_number, emergency_contact_name, emergency_contact_phone } = body;
    const result = await this.employees_request.findFirst({ where: { user_id: userId, status: 'WAITING' } });

    if (result) {
      return await this.employees_request.update({
        where: { id: result.id },
        data: {
          request_date: new Date(),
          email: email,
          phone_number: phone_number,
          emergency_contact_name: emergency_contact_name,
          emergency_contact_phone: emergency_contact_phone,
          notification: {
            update: { is_read: false },
          },
        },
      });
    } else {
      return await this.employees_request.create({
        data: {
          request_date: new Date(),
          user_id: userId,
          status: 'WAITING',
          email: email,
          phone_number: phone_number,
          emergency_contact_name: emergency_contact_name,
          emergency_contact_phone: emergency_contact_phone,
          notification: {
            create: {
              is_read: false,
              message: 'Request perubahan data employee',
              user_id: userId,
            },
          },
        },
      });
    }
  }

  async getLastRequest(userId: number) {
    return await this.employees_request.findFirst({
      where: { user_id: userId },
      orderBy: {
        request_date: 'desc',
      },
    });
  }
}
