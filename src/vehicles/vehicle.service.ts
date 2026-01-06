import { UserBusinessService } from './../helper/helper.service';
import { PrismaService } from '@prisma/prisma.service';
import {
  BadRequestException,
  HttpStatus,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { CreateVehicleDto, UpdateVehicleDto } from './vehicle.dto';
import { getUserRoles } from 'src/auth/roles.helper';
import { UserService } from 'src/users/users.service';
import { UserRule } from 'src/common/enums/user-rule.enum';

@Injectable()
export class VehicleService {
  constructor(
    private prisma: PrismaService,
    private userService: UserService,
    private userHelper: UserBusinessService,
  ) {}

  async registerVehicle(dto: CreateVehicleDto, userId: number) {
    const user = await this.userHelper.getUserWithActiveBusiness(userId);
    // await this.prisma.users.findFirst({
    //   where: {
    //     id: userId,
    //     business: {
    //       isActive: true,
    //     },
    //   },
    //   include: {
    //     business: true,
    //   },
    // });

    // if (!user || !user?.business?.id) {
    //   throw new UnauthorizedException(
    //     'Không tồn tại tài khoản hoặc tài khoản không sở hữu doanh nghiệp nào đang hoạt động',
    //   );
    // }

    const vehicle = await this.prisma.vehicles.findFirst({
      where: { plateNumber: dto?.plateNumber },
    });

    // đã tồn tại thông tin xe và đã được gán owner
    if (vehicle && !!vehicle?.businessesId) {
      throw new BadRequestException(
        'Thông tin xe đã được gán cho 1 doanh nghiệp khác',
      );
    }

    await this.createVehicle(dto, user?.business!.id, userId);

    return {
      status: HttpStatus.CREATED,
      message: 'Đăng ký xe thành công',
    };
  }

  async create(dto: CreateVehicleDto, updatedBy: number) {
    if (!dto?.ownerId) {
      throw new BadRequestException('Thông tin đầu vào không đúng');
    }

    const business = await this.prisma.businesses.findFirst({
      where: {
        id: dto?.ownerId,
        isActive: true,
      },
    });

    if (!business) {
      throw new BadRequestException(
        'Không tồn tại doanh nghiệp hoặc doanh nghiệp không còn hoạt dộng',
      );
    }

    const vehicle = await this.prisma.vehicles.findFirst({
      where: { plateNumber: dto?.plateNumber },
    });

    // đã tồn tại thông tin xe và đã được gán owner
    if (vehicle && !!vehicle?.businessesId) {
      throw new BadRequestException(
        'Thông tin xe đã được gán cho 1 doanh nghiệp khác',
      );
    }

    await this.createVehicle(dto, dto?.ownerId, updatedBy);

    return {
      status: HttpStatus.CREATED,
      message: 'Đăng ký xe thành công',
    };
  }

  private async createVehicle(
    dto: CreateVehicleDto,
    ownerId: number,
    updatedBy: number,
  ) {
    return this.prisma.vehicles.create({
      data: {
        name: dto?.name,
        plateNumber: dto?.plateNumber,
        image: dto?.image,
        additionalService: dto?.additionalService,
        businessesId: ownerId,
        seats: dto?.seats,
        updatedBy,
        vehicleTypes: {
          connect: dto?.vehicleTypes?.map((id) => ({ id })),
        },
      },
    });
  }

  async updateVehicle(id: number, dto: UpdateVehicleDto, updatedBy: number) {
    const existingVehicle = this.prisma.vehicles.findUnique({
      where: {
        id,
      },
    });

    if (!existingVehicle) {
      throw new NotFoundException('Không tồn tại thông tin xe');
    }

    const cleanedDto = Object.fromEntries(
      Object.entries(dto).filter(
        ([_, v]) => v != null && v !== '' && !Array.isArray(v) && v?.length > 0,
      ),
    );

    return this.prisma.vehicles.update({
      where: { id },
      data: {
        ...cleanedDto,
        updatedBy,
      },
    });
  }
}
