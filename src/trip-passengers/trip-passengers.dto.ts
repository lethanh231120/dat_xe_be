import { IsDateString, IsInt, IsOptional } from 'class-validator';

export class BookTicketDto {
  @IsInt()
  tripId: number;
  @IsInt()
  @IsOptional()
  userId?: number;
  @IsInt()
  seatNumber: number;
  @IsInt()
  totalPrice: number;
  @IsInt()
  status: number;
  @IsInt()
  paymentStatus: number;
  @IsInt()
  paymentMethod: number;
  @IsDateString()
  paidAt: string;
}
