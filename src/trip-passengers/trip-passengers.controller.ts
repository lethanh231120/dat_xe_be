import {
  Body,
  Controller,
  Get,
  Injectable,
  Param,
  ParseIntPipe,
  Post,
  Request,
  UseGuards,
} from '@nestjs/common';
import { TripPassengersService } from './trip-passengers.service';
import { BookTicketDto } from './trip-passengers.dto';
import { UserBusinessService } from 'src/helper/helper.service';
import { AuthGuard } from 'src/auth/auth.guard';
import { getUserRoles } from 'src/auth/roles.helper';

@Controller('trip-passengers')
@UseGuards(AuthGuard)
export class TripPassengerController {
  constructor(
    private tripPassengerService: TripPassengersService,
    private helpService: UserBusinessService,
  ) {}

  // dành cho user thường
  @Post('book-ticket')
  async bookTicket(@Body() dto: BookTicketDto, @Request() req) {
    this.helpService.validateUser(req?.user);
    return this.tripPassengerService.bookTicket(dto, req?.user?.id);
  }

  // dành cho user thường
  @Get(':tripId')
  async detailTicket(
    @Param('tripId', ParseIntPipe) tripId: number,
    @Request() req,
  ) {
    const roles = getUserRoles(req?.user);
    if (roles?.isNormal) {
      return this.tripPassengerService.detailTicketForUser(
        tripId,
        req?.user?.id,
      );
    }
  }

  @Post(':tripId/cancel')
  async cancelTicket(
    @Param('tripId', ParseIntPipe) tripId: number,
    @Request() req,
  ) {
    this.helpService.validateUser(req?.user);
    return this.tripPassengerService.cancelTicket(tripId, req?.user?.id);
  }

  @Get('/tripId/pending')
  async getListTicketPending(
    @Param('tripId', ParseIntPipe) tripId: number,
    @Request() req,
  ) {
    this.helpService.validateNotUser(req?.user);
    return this.tripPassengerService.getListTicketPending(
      tripId,
      req?.user?.sub,
    );
  }
}
