import { Controller, Get, Post, Req, Body, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { Public } from './decorators/public.decorator';
import { Roles } from './decorators/roles.decorator';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Public()
  @Post('login')
  login(@Body() payload: LoginDto) {
    // const payload: jwtPayload = { userId: 1, email: 'test@tt.com' };
    console.log('payload', payload['email'], payload['userId']);
    const token = this.authService.createToken(payload);
    console.log('token', token);
    return { token };
  }

  @Roles('admin', 'user')
  @Get('profile')
  getProfile(@Req() req) {
    return {
      message: 'token verified',
      user: req.details,
    };
  }

  @Roles('admin')
  @Get('admin')
  adminOnly() {
    return { message: 'admin access only' };
  }

  @Roles('user')
  @Get('user')
  uerOnly() {
    return { message: 'user access only' };
  }
}
