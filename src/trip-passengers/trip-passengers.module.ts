import { Module } from '@nestjs/common';
import { TripPassengerController } from './trip-passengers.controller';
import { PrismaService } from '@prisma/prisma.service';
import { TripPassengersService } from './trip-passengers.service';

@Module({
  controllers: [TripPassengerController],
  providers: [PrismaService, TripPassengersService],
  exports: [TripPassengersService],
})
export class TripPassengersModule {}
