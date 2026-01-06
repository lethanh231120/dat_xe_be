import { CreateUserDto, UpdateUserDto } from './users.dto';
import { BadRequestException, Injectable } from '@nestjs/common';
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

  async updateInfo(userId: number, data: UpdateUserDto) {
    if (!userId) {
      throw new BadRequestException('Thông tin nđầu vào không đúng');
    }

    return this.prisma.users.update({
      where: { id: userId },
      data,
      select: {
        id: true,
        phone: true,
        avatar: true,
        rule: true,
        name: true,
      },
    });
  }

  async searchUser(q?: string) {
    if (!q) return [];

    return this.prisma.users.findMany({
      where: {
        OR: [{ phone: { contains: q } }, { name: { contains: q } }],
      },
      select: {
        id: true,
        name: true,
        phone: true,
        avatar: true,
      },
      take: 20,
    });
  }
}
