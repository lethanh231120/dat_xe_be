import { CreateUserDto } from './users.dto';
import { UserService } from './users.service';
import { Body, Controller, Get, Post } from '@nestjs/common';

@Controller()
export class UsersController {
  constructor(private readonly usersServivce: UserService) {}

  @Post('register')
  async register(@Body() dto: CreateUserDto) {
    return this.usersServivce.register(dto);
  }
}
