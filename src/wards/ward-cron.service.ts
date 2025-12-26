import { Injectable, OnModuleInit } from '@nestjs/common';
import { PrismaService } from '@prisma/prisma.service';
import axios from 'axios';

@Injectable()
export class WardCronService implements OnModuleInit {
  constructor(private prisma: PrismaService) {}

  async onModuleInit() {
    const { data } = await axios.get(`${process.env.DOMAIN_FULL_ADDRESS}/w`);

    for (const p of data) {
      await this.prisma.wards.upsert({
        where: { code: p.code },
        update: {
          name: p.name,
          divisionType: p.division_type,
          codename: p.codename,
          provinceId: p.province_code,
        },
        create: {
          code: p.code,
          name: p.name,
          divisionType: p.division_type,
          codename: p.codename,
          provinceId: p.province_code,
        },
      });
    }
  }
}
