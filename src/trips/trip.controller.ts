import { AuthGuard } from 'src/auth/auth.guard';
import { CreateTripDto } from './trip.dto';
import { TripService } from './trip.service';
import {
  Body,
  Controller,
  ForbiddenException,
  Logger,
  Post,
  Request,
  UseGuards,
} from '@nestjs/common';
import { getUserRoles } from 'src/auth/roles.helper';

@Controller('trip')
export class TripController {
  constructor(private readonly tripService: TripService) {}
  private readonly logger = new Logger(TripService.name);

  @Post()
  @UseGuards(AuthGuard)
  async create(@Body() dto: CreateTripDto, @Request() req) {
    const roles = getUserRoles(req.user);

    this.logger.log({ roles });
    if (!roles.isAdmin) {
      throw new ForbiddenException('Bạn không có quyền thêm tuyến');
    }
    return this.tripService.create(dto);
  }
}
