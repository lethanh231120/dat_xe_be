import { Module } from '@nestjs/common';
import { TripController } from './trip.controller';
import { TripService } from './trip.service';
import { PrismaService } from '@prisma/prisma.service';
// import { JwtModule } from '@nestjs/jwt';
import { AuthModule } from 'src/auth/auth.module';
import { HelperModule } from 'src/helper/helper.module';

@Module({
  imports: [AuthModule, HelperModule],
  controllers: [TripController],
  providers: [TripService, PrismaService],
  exports: [TripService],
})
export class TripModule {}
