import { IsArray, IsInt, IsOptional, IsString } from 'class-validator';

export class CreateVehicleDto {
  @IsInt()
  @IsOptional()
  ownerId: number;

  @IsString()
  name: string;
  @IsString()
  plateNumber: string;
  @IsString()
  image: string;
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  additionalService: string[];
  @IsInt()
  seats: number;
  @IsInt({ each: true })
  @IsArray()
  vehicleTypes: number[];
}

export class UpdateVehicleDto {
  @IsOptional()
  @IsInt()
  ownerId?: number;

  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsString()
  plateNumber?: string;

  @IsOptional()
  @IsString()
  image?: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  additionalService?: string[];

  @IsOptional()
  @IsInt()
  seats?: number;

  @IsOptional()
  @IsInt()
  vehicleTypeId?: number;
}
