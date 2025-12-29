import { IsEmail, IsEnum, IsNumber, isNumber } from 'class-validator';
import type { Role } from '../types/role.type';

export class LoginDto {
  @IsNumber()
  userId: number;

  @IsEmail()
  email: string;

  @IsEnum(['admin', 'user'])
  role: Role;
}
