import {
  IsBoolean,
  IsDateString,
  IsInt,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  Min,
} from 'class-validator';

export class CreateTripDto {
  @IsInt()
  startProvinceId: number;

  @IsInt()
  endProvinceId: number;

  @IsInt()
  startWardId: number;

  @IsInt()
  endWardId: number;

  @IsString()
  startPoint: string;

  @IsString()
  endPoint: string;

  @IsDateString()
  timeStart: string;

  @IsDateString()
  dateStart: string;

  @IsString()
  price: string;

  @IsString()
  surchargePrice: string;

  @IsOptional()
  @IsInt()
  status?: number = 1; // khởi tạo

  @IsBoolean()
  @IsOptional()
  isActive?: boolean = true;

  @IsInt()
  routeType: number = 1;

  @IsInt()
  frequencyType: number = 1;

  @IsInt()
  @Min(1)
  seatBooked: number;

  @IsNumber(
    { allowNaN: false, allowInfinity: false },
    { message: 'Quãng đường phải là số' },
  )
  @IsPositive({ message: 'Quảng đường phải lớn hơn 0' })
  distance: number;

  @IsInt()
  driverId: number;

  @IsInt()
  businessId: number;

  @IsInt()
  vehicleId: number;
}
