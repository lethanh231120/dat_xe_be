import { Module } from '@nestjs/common';
import { TripPassengerController } from './trip-passengers.controller';
import { PrismaService } from '@prisma/prisma.service';
import { TripPassengersService } from './trip-passengers.service';
import { UsersModule } from 'src/users/users.module';
import { AuthModule } from 'src/auth/auth.module';
import { HelperModule } from 'src/helper/helper.module';

@Module({
  imports: [UsersModule, AuthModule, HelperModule],
  controllers: [TripPassengerController],
  providers: [PrismaService, TripPassengersService],
  exports: [TripPassengersService],
})
export class TripPassengersModule {}
