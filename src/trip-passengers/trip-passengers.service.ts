import { Injectable } from '@nestjs/common';
import { PrismaService } from '@prisma/prisma.service';

@Injectable()
export class TripPassengersService {
  constructor(private readonly prisma: PrismaService) {}

  async bookTicket() {}
}
