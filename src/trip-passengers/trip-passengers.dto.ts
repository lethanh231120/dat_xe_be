import { IsDateString, IsInt, IsOptional, IsString } from 'class-validator';

export class BookTicketDto {
  @IsInt()
  tripId: number;
  @IsInt()
  @IsOptional()
  userId?: number;
  @IsInt()
  seatNumber: number = 1;
  @IsInt()
  totalPrice: number;
  @IsString()
  @IsOptional()
  comment: string;
  @IsInt()
  status: number;
  @IsInt()
  @IsOptional()
  paymentStatus?: number;
  @IsInt()
  paymentMethod: number;
  @IsDateString()
  @IsOptional()
  paidAt: string;
}
