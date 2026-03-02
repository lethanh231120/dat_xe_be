import { BadRequestException, HttpStatus, Injectable } from '@nestjs/common';
import { PrismaService } from '@prisma/prisma.service';
import { BookTicketDto } from './trip-passengers.dto';
import {
  PaymentMethod,
  PaymentStatus,
  TicketStatus,
} from 'src/common/enums/trip.enum';
import { UserRule } from 'src/common/enums/user-rule.enum';

@Injectable()
export class TripPassengersService {
  constructor(private readonly prisma: PrismaService) {}

  async bookTicket(dto: BookTicketDto, userId: number) {
    // lấy thông tin tổng số ghế trên xe
    // lấy thông tin ghế đã đặt trong trip
    const dataTrip = await this.prisma.trips.findFirst({
      where: {
        id: dto?.tripId,
        isActive: true,
      },
      select: {
        id: true,
        seatBooked: true,
        vehicle: {
          select: {
            seats: true,
          },
        },
      },
    });
    if (
      dataTrip?.vehicle &&
      Number(dto?.seatNumber) + Number(dataTrip?.seatBooked) >
        dataTrip.vehicle.seats
    ) {
      throw new BadRequestException('Chuyến đi không còn đủ số chỗ ngồi');
    }
    await this.prisma.tripPassengers.create({
      data: {
        tripId: dto?.tripId,
        userId,
        seatNumber: dto?.seatNumber,
        totalPrice: dto?.totalPrice,
        paymentMethod: dto?.paymentMethod,
        comment: dto?.comment,
        paymentStatus: dto?.paymentStatus ?? PaymentStatus?.UNPAID,
        status:
          dto?.paymentMethod === PaymentMethod?.CASH
            ? TicketStatus?.SUCCESS
            : TicketStatus?.PENDING,
        paidAt: dto?.paidAt ?? '',
      },
    });

    const data = this.getDetailTrip(dto?.tripId, userId);
    return {
      status: HttpStatus.OK,
      message: 'Đặt vé thành công',
      data,
    };
  }

  async detailTicketForUser(tripId: number, userId: number) {
    const data = this.getDetailTrip(tripId, userId);
    return {
      status: HttpStatus.OK,
      data,
    };
  }
  async cancelTicket(tripId: number, userId: number) {
    await this.prisma.tripPassengers.update({
      where: {
        tripId: tripId,
        userId: userId,
      },
      data: {
        status: TicketStatus?.CANCELLED,
      },
    });
  }

  async getListTicketPending(tripId: number, userId: number) {
    const user = await this.prisma.users.findFirst({
      where: {
        id: userId,
      },
    });
    const trip = await this.prisma.trips.findFirst({
      where: {
        id: tripId,
        isActive: true,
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
      const data = await this.prisma.tripPassengers.findMany({
        where: {
          id: tripId,
          status: TicketStatus?.PENDING,
        },
        select: {
          id: true,
          comment: true,
          paymentStatus: true,
          paidAt: true,
          paymentMethod: true,
          seatNumber: true,
          user: {
            select: {
              id: true,
              phone: true,
              name: true,
            },
          },
        },
      });
      return {
        status: HttpStatus.OK,
        data,
      };
    }
  }

  private getDetailTrip(tripId, userId) {
    const data = this.prisma.trips.findFirst({
      where: {
        id: tripId,
        isActive: true,
      },
      select: {
        id: true,
        startPoint: true,
        endPoint: true,
        startAt: true,
        endAt: true,
        status: true,
        distance: true,
        vehicle: {
          select: {
            name: true,
            plateNumber: true,
            seats: true,
          },
        },
        drivers: {
          select: {
            name: true,
            phone: true,
          },
        },
        tripPassengers: {
          where: {
            userId: userId,
          },
          select: {
            seatNumber: true,
            totalPrice: true,
            status: true,
            paymentStatus: true,
            paidAt: true,
            paymentMethod: true,
          },
        },
      },
    });
    return data;
  }
}
