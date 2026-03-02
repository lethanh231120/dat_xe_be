import { AuthGuard } from 'src/auth/auth.guard';
import {
  assignDriveForTripDto,
  AssignVehicleForTripDto,
  CreateTripByBusinessDto,
  UpdateTripByBusinessDto,
} from './trip.dto';
import { TripService } from './trip.service';
import {
  Body,
  Controller,
  Get,
  Logger,
  Param,
  ParseIntPipe,
  Post,
  Request,
  UseGuards,
} from '@nestjs/common';
import { UserBusinessService } from 'src/helper/helper.service';

@Controller('trip')
@UseGuards(AuthGuard)
export class TripController {
  constructor(
    private readonly tripService: TripService,
    private helpService: UserBusinessService,
  ) {}
  private readonly logger = new Logger(TripService.name);

  // dành cho doanh nghiệp
  @Post()
  async createTripByBusiness(
    @Body() dto: CreateTripByBusinessDto,
    @Request() req,
  ) {
    this.helpService.validateBusiness(req?.user);
    return this.tripService.createTripByBusiness(dto, req?.user?.sub);
  }

  @Post(':tripId')
  async updateTrip(
    @Param('tripId', ParseIntPipe) tripId: number,
    @Body() dto: UpdateTripByBusinessDto,
    @Request() req,
  ) {
    this.helpService.validateBusiness(req?.user);
    return this.tripService.updateTripByBusiness(dto, tripId, req?.user?.sub);
  }

  @Post(':tripId/assign-driver')
  async assignDriveForTrip(
    @Param('tripId', ParseIntPipe) tripId: number,
    @Body() dto: assignDriveForTripDto,
    @Request() req,
  ) {
    this.helpService.validateBusiness(req?.user);
    return this.tripService.assignDriveForTrip(tripId, dto, req?.user?.sub);
  }

  @Post(':tripId/assign-vehicle')
  async assignVehicleForTrip(
    @Param('tripId', ParseIntPipe) tripId: number,
    @Body() dto: AssignVehicleForTripDto,
    @Request() req,
  ) {
    this.helpService.validateBusiness(req?.user);
    return this.tripService.assignVehicleForTrip(tripId, dto, req?.user?.sub);
  }

  @Post(':tripId/active')
  async activeTrip(
    @Param('tripId', ParseIntPipe) tripId: number,
    @Request() req,
  ) {
    this.helpService.validateBusiness(req?.user);
    return this.tripService.activeTrip(tripId, req?.user?.sub);
  }

  @Post(':tripId/deactive')
  async deactiveTrip(
    @Param('tripId', ParseIntPipe) tripId: number,
    @Request() req,
  ) {
    this.helpService.validateBusiness(req?.user);
    return this.tripService.deactiveTrip(tripId, req?.user?.sub);
  }

  @Post(':tripId/status')
  async updateStatus(
    @Param('tripId', ParseIntPipe) tripId: number,
    @Request() req,
  ) {
    this.helpService.validateNotUser(req?.user);
    return this.tripService.updateStatus(tripId, req?.user?.sub);
  }

  @Get(':id')
  async detail(@Param('id', ParseIntPipe) id: number, @Request() req) {
    return this.tripService.getDetailTrip(id, req?.user?.sub);
  }
}
