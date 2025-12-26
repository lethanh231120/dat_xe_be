import { Injectable, OnModuleInit } from '@nestjs/common';
import { PrismaService } from '@prisma/prisma.service';
import axios from 'axios';

@Injectable()
export class ProvinceCronService implements OnModuleInit {
  constructor(private prisma: PrismaService) {}

  async onModuleInit() {
    const { data } = await axios.get('https://provinces.open-api.vn/api/v2/p');

    for (const p of data) {
      await this.prisma.provinces.upsert({
        where: { code: p.code },
        update: {
          name: p.name,
          divisionType: p.division_type,
          codename: p.codename,
          phoneCode: p.phone_code,
        },
        create: {
          code: p.code,
          name: p.name,
          divisionType: p.division_type,
          codename: p.codename,
          phoneCode: p.phone_code,
        },
      });
    }
  }
}
