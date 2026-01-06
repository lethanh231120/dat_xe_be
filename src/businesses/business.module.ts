import { Module } from '@nestjs/common';
import { AuthModule } from 'src/auth/auth.module';
import { BusinessesController } from './business.controller';
import { BusinessesService } from './business.service';
import { PrismaService } from '@prisma/prisma.service';
import { UsersModule } from 'src/users/users.module';
import { HelperModule } from 'src/helper/helper.module';

@Module({
  imports: [AuthModule, UsersModule, HelperModule],
  controllers: [BusinessesController],
  providers: [BusinessesService, PrismaService],
  exports: [BusinessesService],
})
export class BusinessesModule {}
