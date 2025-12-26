import { IsArray, IsInt, IsOptional, IsString } from 'class-validator';

export class CreateVehicleDto {
  @IsInt()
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

  @IsInt()
  vehicleTypeId: number;
}
