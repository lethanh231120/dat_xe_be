import { Injectable } from '@nestjs/common';
import { PrismaService } from '@prisma/prisma.service';
import { CreateTripDto } from './trip.dto';

@Injectable()
export class TripService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateTripDto) {
    
  }
}
