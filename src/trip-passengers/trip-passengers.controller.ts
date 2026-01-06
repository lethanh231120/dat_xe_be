import { Body, Controller, Injectable, Post, Request } from '@nestjs/common';
import { TripPassengersService } from './trip-passengers.service';
import { BookTicketDto } from './trip-passengers.dto';

@Controller('trip-passengers')
export class TripPassengerController {
  constructor(private tripPassengerService: TripPassengersService) {}

  @Post('book-ticket')
  async bookTicket(@Body() dto: BookTicketDto, @Request() req) {

    return this.tripPassengerService.bookTicket();
  }
}
