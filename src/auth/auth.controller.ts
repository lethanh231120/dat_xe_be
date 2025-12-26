import { AuthService } from './auth.service';
import { LoginDto, RefreshDto, RegisterUser } from './auth.dto';
import { Body, Controller, Get, Post } from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  async register(@Body() dto: RegisterUser) {
    return this.authService.register(dto);
  }

  // @Throttle( { limit: 3, ttl: 60 } )
  @Post('login')
  async login(@Body() dto: LoginDto) {
    return this.authService.login(dto);
  }

  @Post('refresh')
  async refresh(@Body() dto: RefreshDto) {
    return this.authService.refresh(dto);
  }
}
