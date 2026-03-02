import { UserBusinessService } from './../helper/helper.service';
import {
  BadRequestException,
  HttpCode,
  HttpStatus,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { PrismaService } from '@prisma/prisma.service';
import {
  assignDriveForTripDto,
  AssignVehicleForTripDto,
  CreateTripByBusinessDto,
  UpdateTripByBusinessDto,
} from './trip.dto';
import {
  FrequencyType,
  RouteType,
  StatusTrip,
  TicketStatus,
} from 'src/common/enums/trip.enum';
import { AssignVehicleDto } from 'src/businesses/business.dto';
import { UserRule } from 'src/common/enums/user-rule.enum';

@Injectable()
export class TripService {
  constructor(
    private prisma: PrismaService,
    private helpService: UserBusinessService,
  ) {}

  async createTripByBusiness(dto: CreateTripByBusinessDto, userId: number) {
    const user = await this.helpService.getUserWithActiveBusiness(userId);

    if (dto?.driverIds && dto?.driverIds?.length > 0) {
      // lấy danh sách tài xế
      const driveInBusiness = await this.prisma.users.findMany({
        where: {
          id: { in: dto?.driverIds },
          businessId: user?.business?.id,
        },
      });

      // tất cả tài xế có thuộc doanh nghiệp không
      if (driveInBusiness?.length !== dto?.driverIds?.length) {
        throw new BadRequestException(
          'Thông tin tài xế không thuộc doanh nghiệp của bạn',
        );
      }
    }

    // kiểm tra phương tiện có thuộc doanh nghiệp không
    if (dto?.vehicleId) {
      const vehicle = await this.prisma.vehicles.findFirst({
        where: {
          id: dto?.vehicleId,
          businessesId: user?.business?.id,
        },
      });

      if (!vehicle) {
        throw new BadRequestException('Xe không thuộc doanh nghiệp');
      }
    }

    if (dto?.timeSlots?.length > 0) {
      const slots = dto?.timeSlots?.map((s) => ({
        start: new Date(s?.startAt),
        end: new Date(s?.endAt),
      }));
      for (const s of slots) {
        if (s?.start >= s?.end) {
          throw new BadRequestException('startAt phải nhỏ hơn endAt');
        }
      }
      const sorted = [...slots]?.sort(
        (a, b) => a.start.getTime() - b.start.getTime(),
      );

      for (let i = 0; i < sorted.length - 1; i++) {
        if (sorted[i].end > sorted[i + 1].start) {
          throw new BadRequestException('Các khung thời gian bị trùng nhau');
        }
      }

      // check trùng lịch tài xế
      if (dto?.driverIds?.length) {
        for (const slot of slots) {
          const conflict = await this.prisma.trips.findFirst({
            where: {
              drivers: {
                some: { id: { in: dto?.driverIds } },
              },
              AND: [
                { startAt: { lt: slot?.end } },
                { endAt: { gt: slot?.start } },
              ],
            },
          });

          if (conflict) {
            throw new BadRequestException(
              `Tài xế đã được phân công vào khung giờ ${slot?.start}-${slot?.end}`,
            );
          }
        }
      }
      // check trùng lịch phương tiện
      if (dto?.vehicleId) {
        for (const slot of slots) {
          const conflictVehicle = await this.prisma.trips.findFirst({
            where: {
              vehicleId: dto?.vehicleId,
              AND: [
                { startAt: { lt: slot?.end } },
                { endAt: { gt: slot?.start } },
              ],
            },
          });

          if (conflictVehicle) {
            throw new BadRequestException(
              `Phương tiện đã được phân công vào khung giờ ${slot?.start}-${slot?.end}`,
            );
          }
        }
      }

      await this.prisma.$transaction(
        slots.map((slot) =>
          this.prisma.trips.create({
            data: {
              startProvinceId: dto.startProvinceId,
              endProvinceId: dto.endProvinceId,
              startWardId: dto.startWardId,
              endWardId: dto.endWardId,
              startPoint: dto?.startPoint || '',
              endPoint: dto?.endPoint || '',
              startAt: slot.start,
              endAt: slot.end,
              price: dto.price,
              surchargePrice: dto?.surchargePrice || '',
              status: dto.status ?? StatusTrip?.ACTIVE,
              isActive: dto.isActive ?? true,
              routeType: dto.routeType ?? RouteType?.ONE_WAY,
              frequencyType: dto.frequencyType ?? FrequencyType?.DAILY_OPTION,
              seatBooked: dto.seatBooked ?? 0,
              distance: dto.distance ?? 0,
              vehicleId: dto?.vehicleId || null,
              businessId: user.business!.id,
              ...(dto.driverIds?.length
                ? {
                    drivers: {
                      connect: dto.driverIds.map((id) => ({ id })),
                    },
                  }
                : []),
            },
          }),
        ),
      );

      return {
        status: HttpStatus.CREATED,
        message: 'Thêm chuyến đi thành công',
      };
    }
  }

  async updateStatus(tripId: number, userId: number) {
    const user = await this.prisma.users.findFirst({
      where: {
        id: userId,
      },
    });
    const trip = await this.prisma.trips.findFirst({
      where: {
        id: tripId,
        isActive: true,
        status: {
          notIn: [StatusTrip?.CLOSED, StatusTrip?.SUCCESS],
        },
      },
    });

    if (!user || !trip) {
      throw new BadRequestException('Không tồn tại tài khoản hoặc chuyến đi');
    }

    if (
      user?.rule === UserRule?.ADMIN ||
      ([UserRule?.BUSINESS_OWER, UserRule?.DRIVE]?.includes(user?.rule) &&
        user?.businessId === trip?.businessId)
    ) {
      await this.updateStatusTrip(tripId, StatusTrip?.SUCCESS);
      return {
        status: HttpStatus.OK,
        message: 'Cập nhật trạng thái chuyến đi thành công',
      };
    }
  }

  async updateStatusTrip(tripId: number, status: number) {
    await this.prisma.trips.update({
      where: { id: tripId },
      data: {
        status,
      },
    });
  }

  async updateTripByBusiness(
    dto: UpdateTripByBusinessDto,
    tripId: number,
    userId: number,
  ) {
    const user = await this.helpService.getUserWithActiveBusiness(userId);
    await this.getTripByBusiness(userId, user?.business?.id);

    await this.prisma.trips.update({
      where: { id: tripId },
      data: {
        ...dto,
      },
    });
    return {
      status: HttpStatus.OK,
      message: 'Cập nhật thông tin chuyến đi thành công',
    };
  }

  async assignDriveForTrip(
    tripId: number,
    dto: assignDriveForTripDto,
    userId: number,
  ) {
    const user = await this.helpService.getUserWithActiveBusiness(userId);
    await this.getTripByBusiness(userId, user?.business?.id);
    await this.prisma.trips.update({
      where: { id: tripId },
      data: {
        ...(dto?.driverIds?.length && {
          drivers: {
            connect: dto?.driverIds.map((id) => ({ id })),
          },
        }),
      },
    });
  }

  async assignVehicleForTrip(
    tripId: number,
    dto: AssignVehicleForTripDto,
    userId: number,
  ) {
    const user = await this.helpService.getUserWithActiveBusiness(userId);
    await this.getTripByBusiness(userId, user?.business?.id);
    await this.prisma.trips.update({
      where: { id: tripId },
      data: {
        vehicleId: dto?.vehicleId,
      },
    });
  }

  async activeTrip(tripId: number, userId: number) {
    const user = await this.helpService.getUserWithActiveBusiness(userId);
    const tripData = await this.prisma.trips.findUnique({
      where: {
        id: tripId,
      },
      select: {
        id: true,
        startAt: true,
        endAt: true,
        vehicle: true,
        status: true,
        drivers: {
          select: {
            id: true,
            phone: true,
            isActive: true,
            name: true,
            businessId: true,
          },
        },
      },
    });

    if (
      user?.businessId !== tripData?.vehicle?.businessesId &&
      tripData?.drivers?.some((item) => item?.businessId !== user?.businessId)
    ) {
      throw new BadRequestException(
        'Thông tin tài xế, phương tiện không thuộc sở hữu doanh nghiệp của bạn',
      );
    }
    if (
      tripData?.drivers &&
      tripData?.drivers.length > 0 &&
      tripData?.startAt &&
      tripData?.endAt &&
      tripData?.status !== StatusTrip?.CLOSED &&
      tripData?.vehicle
    ) {
      await this.prisma.trips.update({
        where: { id: tripId },
        data: {
          isActive: true,
        },
      });
      return {
        status: HttpStatus.OK,
        message: 'Active chuyến đi thành công',
      };
    }

    throw new BadRequestException('Không thể active chuyến đi.');
  }

  async deactiveTrip(tripId: number, userId: number) {
    const user = await this.helpService.getUserWithActiveBusiness(userId);
    const tripData = await this.prisma.trips.findUnique({
      where: {
        id: tripId,
      },
      select: {
        id: true,
        startAt: true,
        endAt: true,
        vehicle: true,
        status: true,
        drivers: {
          select: {
            id: true,
            phone: true,
            isActive: true,
            name: true,
            businessId: true,
          },
        },
      },
    });

    if (
      user?.businessId !== tripData?.vehicle?.businessesId &&
      tripData?.drivers?.some((item) => item?.businessId !== user?.businessId)
    ) {
      throw new BadRequestException(
        'Thông tin tài xế, phương tiện không thuộc sở hữu doanh nghiệp của bạn',
      );
    }
    await this.prisma.trips.update({
      where: { id: tripId },
      data: {
        isActive: false,
      },
    });
    return {
      status: HttpStatus.OK,
      message: 'Active chuyến đi thành công',
    };
  }

  async getDetailTrip(id: number, userId: number) {
    const detailTrip = await this.prisma.trips.findUnique({
      where: { id: Number(id) },
      select: {
        id: true,
        startProvince: {
          select: {
            code: true,
            name: true,
          },
        },
        endProvince: {
          select: {
            code: true,
            name: true,
          },
        },
        startWard: {
          select: {
            code: true,
            name: true,
          },
        },
        endWard: {
          select: {
            code: true,
            name: true,
          },
        },
        startPoint: true,
        endPoint: true,
        startAt: true,
        endAt: true,
        price: true,
        surchargePrice: true,
        status: true,
        routeType: true,
        isActive: true,
        frequencyType: true,
        seatBooked: true,
        distance: true,
        drivers: {
          select: {
            phone: true,
            avatar: true,
            name: true,
            isActive: true,
            rule: true,
          },
        },
        tripPassengers: {
          where: { status: TicketStatus?.SUCCESS },
          select: {
            seatNumber: true,
            user: {
              select: {
                id: true,
                name: true,
                phone: true,
              },
            },
          },
        },
        business: {
          select: {
            fullName: true,
            phone: true,
            taxCode: true,
            address: true,
            ward: {
              select: {
                code: true,
                name: true,
              },
            },
            province: {
              select: {
                code: true,
                name: true,
              },
            },
            isActive: true,
          },
        },
        vehicle: {
          select: {
            name: true,
            plateNumber: true,
            image: true,
            additionalService: true,
            seats: true,
          },
        },
      },
    });

    return detailTrip;
  }

  private async getTripByBusiness(tripId: number, businessId?: number) {
    const trip = await this.prisma.trips.findFirst({
      where: {
        id: tripId,
        businessId,
      },
    });
    if (!trip) {
      throw new BadRequestException(
        'Không tồn tại chuyến đi này trong doanh nghiệp của bạn',
      );
    }
  }
}
