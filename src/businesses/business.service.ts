import {
  BadRequestException,
  HttpStatus,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { PrismaService } from '@prisma/prisma.service';
import {
  AssignStaffDto,
  AssignVehicleDto,
  CreateBusinessesDto,
  RegisterBusinessesDto,
} from './business.dto';
import { UserService } from 'src/users/users.service';
import { UserRule } from 'src/common/enums/user-rule.enum';
import { getUserRoles } from 'src/auth/roles.helper';
import { UserBusinessService } from 'src/helper/helper.service';

@Injectable()
export class BusinessesService {
  constructor(
    private prisma: PrismaService,
    private userService: UserService,
    private helpService: UserBusinessService,
  ) {}

  async register(dto: RegisterBusinessesDto, userId: number) {
    const user = await this.prisma.users.findUnique({
      where: { id: userId },
    });

    if (!user) {
      throw new UnauthorizedException('Không tồn tại tài khoản');
    }

    const roles = getUserRoles(user);
    await this.validateBusinessRegistration(user?.id, roles);
    await this.createBusiness(dto, user?.id);
    if (roles?.isDrive || roles?.isNormal) {
      await this.userService.updateInfo(user?.id, {
        rule: UserRule.BUSINESS_OWER,
      });
    }
    return {
      status: HttpStatus.CREATED,
      message: 'Đăng ký doanh nghiệp thành công',
    };
  }

  async create(dto: CreateBusinessesDto, userId: number) {
    if (dto?.vehicles?.length === 0) {
      throw new BadRequestException('Thông tin phương tiện không đúng');
    }
    return this.register(dto, dto?.ownerId);
  }

  async assignStaffForBusiness(businessId: number, dto: AssignStaffDto) {
    const { userIds } = dto;
    const business = await this.prisma.businesses.findUnique({
      where: { id: businessId, isActive: true },
    });

    if (!business) {
      throw new BadRequestException('Doanh nghiệp không tồn tại hoặc bị khóa');
    }

    const users = await this.prisma.users.findMany({
      where: {
        id: { in: userIds },
        isActive: true,
        rule: { in: [UserRule?.DRIVE, UserRule?.USER] },
      },
    });
    if (users?.length !== userIds?.length) {
      throw new BadRequestException(
        'Có user không tồn tại hoặc đã bị khóa. Chỉ được gán các user không phải là chủ doanh nghiệp',
      );
    }

    const conflictUsers = users?.filter(
      (u) => u?.businessId && u?.businessId !== businessId,
    );
    if (conflictUsers.length) {
      throw new BadRequestException(
        `User đã thuộc doanh nghiệp khác: ${conflictUsers
          .map((u) => u.id)
          .join(', ')}`,
      );
    }

    await this.prisma.users.updateMany({
      where: {
        id: { in: userIds },
      },
      data: {
        businessId,
      },
    });

    return {
      status: HttpStatus.CREATED,
      message: 'Thêm nhân viên cho doanh nghiệp thành công',
    };
  }

  async assignVehicleForBusiness(
    businessId: number,
    dto: AssignVehicleDto,
    userId,
  ) {
    // const { vehicleIds } = dto;
    // const business = await this.prisma.businesses.findUnique({
    //   where: { id: businessId, isActive: true },
    // });
    // if (!business) {
    //   throw new BadRequestException('Doanh nghiệp không tồn tại hoặc bị khóa');
    // }
    // const vehicles = await this.prisma.vehicles.findMany({
    //   where: {
    //     id: { in: vehicleIds },
    //     isActive: true,
    //     rule: { in: [UserRule?.DRIVE, UserRule?.USER] },
    //   },
    // });
    // if (users?.length !== userIds?.length) {
    //   throw new BadRequestException(
    //     'Có user không tồn tại hoặc đã bị khóa. Chỉ được gán các user không phải là chủ doanh nghiệp',
    //   );
    // }
    // const conflictUsers = users?.filter(
    //   (u) => u?.businessId && u?.businessId !== businessId,
    // );
    // if (conflictUsers.length) {
    //   throw new BadRequestException(
    //     `User đã thuộc doanh nghiệp khác: ${conflictUsers
    //       .map((u) => u.id)
    //       .join(', ')}`,
    //   );
    // }
    // await this.prisma.users.updateMany({
    //   where: {
    //     id: { in: userIds },
    //   },
    //   data: {
    //     businessId,
    //   },
    // });
    // return {
    //   success: true,
    //   assignedCount: userIds?.length,
    // };
  }

  async getAllUserByBusinessId(businessId) {
    const users = await this.prisma.users.findMany({
      where: {
        businessId: businessId,
      },
    });

    return users;
  }

  async getAllUserInBusiness(userId) {
    const user = await this.helpService.getUserWithActiveBusiness(userId);
    return this.getAllUserByBusinessId(user?.business?.id);
  }

  private async validateBusinessRegistration(userId: number, roles: any) {
    if (roles?.isDrive) {
      await this.validateDriver(userId);
    } else if (roles?.isBusinessOwner) {
      await this.checkActiveBusiness(userId);
    } else if (roles?.isNormal) {
      await this.checkActiveBusiness(userId);
    }
  }

  private async validateDriver(userId: number) {
    const validDriver = await this.prisma.trips.findFirst({
      where: {
        drivers: {
          some: {
            id: userId, // id của user/driver
            business: {
              isActive: true,
            },
          },
        },
      },
    });

    if (validDriver) {
      throw new BadRequestException(
        'Tài khoản đang được gán làm tài xế cho doanh nghiệp khác',
      );
    }
  }

  private async checkActiveBusiness(userId: number) {
    const businessActive = await this.prisma.businesses.findFirst({
      where: {
        users: {
          some: {
            id: userId,
            rule: UserRule.BUSINESS_OWER,
          },
        },
        isActive: true,
      },
    });

    if (businessActive) {
      throw new BadRequestException(
        'Tài khoản này đã đăng ký doanh nghiệp rồi. Mỗi tài khoản chỉ được sở hữu một doanh nghiệp.',
      );
    }
  }

  private async createBusiness(dto: RegisterBusinessesDto, ownerId: number) {
    return this.prisma.businesses.create({
      data: {
        fullName: dto?.fullName,
        phone: dto?.phone,
        taxCode: dto?.taxCode,
        email: dto?.email,
        address: dto?.address,
        users: { connect: { id: ownerId } },
        vehicles: { connect: dto?.vehicles?.map((id) => ({ id })) },
        wardId: dto?.wardId,
        provinceId: dto?.provinceId,
        isActive: dto?.isActive ?? true,
      },
    });
  }
}
