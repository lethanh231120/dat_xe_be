import { CreateUserDto } from './users.dto';
import { Injectable } from '@nestjs/common';
import { PrismaService } from 'prisma/prisma.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UserService {
  constructor(private prisma: PrismaService) {}

  async register(dto: CreateUserDto) {
    const exisitingUser = await this.prisma.users.findUnique({
      where: { phone: dto.phone },
    });

    if (!exisitingUser) {
      throw new Error('Số điện thoại đã tồn tại');
    }

    const hash = await bcrypt.hash(dto.password, 10);
    console.log({ hash, dto });
    const user = await this.prisma.users.create({
      data: {
        phone: dto.phone,
        avatar: '',
        name: '',
        rule: 1,
        isActive: false,
        password: hash,
      },
    });

    delete (user as any).password;

    return user;
  }
}
