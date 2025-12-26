import { IsString } from 'class-validator';

export class CreatVehicleTypeDto {
  @IsString()
  name: string;
}
