import { RoleEnum } from '../config/role.enum';
export class UserPayload {
  sub: number;
  email: string;
  roles: RoleEnum[];
}
