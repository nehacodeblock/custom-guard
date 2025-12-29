import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { jwtPayload } from './interface/jwtPayload';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(private readonly jwtService: JwtService) {}

  createToken(loginData: LoginDto): string {
    const payload: jwtPayload = {
      userId: loginData.userId,
      email: loginData.email,
      role: loginData.role,
    };
    console.log('login dto --', payload);
    return this.jwtService.sign(payload);
  }
}
