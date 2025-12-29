import { Role } from '../types/role.type';

export interface jwtPayload {
  userId: number;
  email: string;
  role: Role;
}
