import {
  BadRequestException,
  HttpCode,
  HttpStatus,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { PrismaService } from '@prisma/prisma.service';
import { CreateVehicleTypeDto } from './vehicle_type.dto';
import { getUserRoles } from 'src/auth/roles.helper';

@Injectable()
export class VehicleTypeServive {
  constructor(private prisma: PrismaService) {}
  async createVehicleType(dto: CreateVehicleTypeDto, userId: number) {
    const user = await this.prisma.users.findUnique({
      where: { id: userId },
    });
    if (!user) {
      throw new UnauthorizedException('Không tồn tại tài khoản');
    }
    const rules = getUserRoles(user);

    if (rules?.isNormal) {
      throw new UnauthorizedException('Bạn không có quyền');
    }

    const exitVehicleType = await this.prisma.vehicleType.findMany({
      where: {
        name: dto?.name?.trim(),
      },
    });

    if (exitVehicleType?.length > 0) {
      throw new BadRequestException('Đã tồn tại thuộc tính');
    }

    await this.prisma.vehicleType.create({
      data: {
        name: dto?.name,
      },
    });

    return {
      status: HttpStatus.CREATED,
      message: 'Tạo thuộc tính thành công',
    };
  }
}
