import { Module } from '@nestjs/common';
import { ProvinceCronService } from './province-cron.service';
import { PrismaService } from '@prisma/prisma.service';

@Module({
  providers: [ProvinceCronService, PrismaService],
})
export class ProvinceModule {}
