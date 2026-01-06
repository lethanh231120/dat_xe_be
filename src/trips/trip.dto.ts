import { Type } from 'class-transformer';
import {
  ArrayMinSize,
  IsArray,
  IsBoolean,
  IsDateString,
  IsInt,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  ValidateNested,
} from 'class-validator';
import { StatusTrip } from 'src/common/enums/trip.enum';

export class TimeSlotDto {
  @IsDateString()
  startAt: string;

  @IsDateString()
  endAt: string;
}

export class CreateTripByBusinessDto {
  @IsInt()
  startProvinceId: number;
  @IsInt()
  endProvinceId: number;
  @IsInt()
  startWardId: number;
  @IsInt()
  endWardId: number;
  @IsString()
  @IsOptional()
  startPoint?: string;
  @IsString()
  @IsOptional()
  endPoint?: string;
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => TimeSlotDto)
  timeSlots: TimeSlotDto[];
  @IsString()
  price: string;
  @IsString()
  @IsOptional()
  surchargePrice?: string;

  @IsOptional()
  @IsInt()
  status?: number = StatusTrip?.ACTIVE; // khởi tạo
  @IsOptional()
  @IsBoolean()
  isActive?: boolean = true;
  @IsInt()
  routeType: number;
  @IsInt()
  frequencyType: number;
  @IsInt()
  @IsOptional()
  seatBooked: number = 0;

  @IsOptional()
  @IsNumber(
    { allowNaN: false, allowInfinity: false },
    { message: 'Quãng đường phải là số' },
  )
  @IsPositive({ message: 'Quảng đường phải lớn hơn 0' })
  distance?: number;

  @IsInt({ each: true })
  @IsOptional()
  driverIds?: number[] = [];

  @IsInt()
  @IsOptional()
  vehicleId?: number;

  @IsInt()
  @IsOptional()
  businessId?: number;
}

export class UpdateTripByBusinessDto {
  @IsInt()
  @IsOptional()
  startProvinceId?: number;
  @IsInt()
  @IsOptional()
  endProvinceId?: number;
  @IsInt()
  @IsOptional()
  startWardId?: number;
  @IsInt()
  @IsOptional()
  endWardId?: number;
  @IsString()
  @IsOptional()
  startPoint?: string;
  @IsString()
  @IsOptional()
  endPoint?: string;
  @IsOptional()
  @IsDateString()
  startAt: string;
  @IsDateString()
  @IsOptional()
  endAt: string;
  @IsString()
  @IsOptional()
  price?: string;
  @IsString()
  @IsOptional()
  surchargePrice?: string;

  @IsOptional()
  @IsInt()
  status?: number = StatusTrip?.ACTIVE; // khởi tạo
  @IsOptional()
  @IsBoolean()
  isActive?: boolean = true;
  @IsInt()
  @IsOptional()
  routeType?: number;
  @IsInt()
  @IsOptional()
  frequencyType?: number;
  @IsInt()
  @IsOptional()
  seatBooked?: number = 0;

  @IsOptional()
  @IsNumber(
    { allowNaN: false, allowInfinity: false },
    { message: 'Quãng đường phải là số' },
  )
  @IsPositive({ message: 'Quảng đường phải lớn hơn 0' })
  distance?: number;

  // @IsInt({ each: true })
  // @IsOptional()
  // driverIds?: number[];

  // @IsInt()
  // @IsOptional()
  // vehicleId?: number;

  @IsInt()
  @IsOptional()
  businessId?: number;
}

export class assignDriveForTripDto {
  @IsInt({ each: true })
  driverIds: number[];
}

export class AssignVehicleForTripDto {
  @IsInt()
  vehicleId: number;
}
