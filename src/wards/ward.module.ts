import { Module } from '@nestjs/common';
import { WardCronService } from './ward-cron.service';
import { PrismaService } from '@prisma/prisma.service';

@Module({
  providers: [WardCronService, PrismaService],
})
export class WardModule {}
