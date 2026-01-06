import { Module } from '@nestjs/common';
import { UserBusinessService } from './helper.service';
import { PrismaService } from '@prisma/prisma.service';

@Module({
  providers: [UserBusinessService, PrismaService],
  exports: [UserBusinessService],
})
export class HelperModule {}
