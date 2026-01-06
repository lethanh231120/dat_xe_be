import { VehicleTypeServive } from './vehicle-type.serviec';
import { Module } from '@nestjs/common';
import { VehicleTypeController } from './vehicle-type.controller';
import { PrismaService } from '@prisma/prisma.service';
import { AuthModule } from 'src/auth/auth.module';
import { UsersModule } from 'src/users/users.module';

@Module({
  imports: [AuthModule, UsersModule],
  controllers: [VehicleTypeController],
  providers: [VehicleTypeServive, PrismaService],
  exports: [VehicleTypeServive],
})
export class VehicleTypeModule {}
