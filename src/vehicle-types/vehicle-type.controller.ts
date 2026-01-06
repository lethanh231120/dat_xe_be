import { Body, Controller, Post, Request, UseGuards } from '@nestjs/common';
import { VehicleTypeServive } from './vehicle-type.serviec';
import { CreateVehicleTypeDto } from './vehicle_type.dto';
import { AuthGuard } from 'src/auth/auth.guard';

@Controller('vehicle-type')
@UseGuards(AuthGuard)
export class VehicleTypeController {
  constructor(private readonly vehicleTypeService: VehicleTypeServive) {}

  @Post('create')
  async create(@Body() dto: CreateVehicleTypeDto, @Request() req) {
    console.log({ dto111111111111: dto });
    return this.vehicleTypeService.createVehicleType(dto, req?.user?.sub);
  }
}
