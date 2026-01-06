import {
  ArrayNotEmpty,
  IsArray,
  IsBoolean,
  IsEmail,
  IsIn,
  IsInt,
  IsOptional,
  IsString,
} from 'class-validator';

export class RegisterBusinessesDto {
  @IsString()
  fullName: string;

  @IsString()
  phone: string;

  @IsString()
  taxCode: string;

  @IsEmail({}, { message: 'Email không đúng định dạng' })
  email: string;

  @IsString()
  address: string;

  @IsInt({ each: true })
  @IsOptional()
  vehicles?: number[];

  @IsInt()
  wardId: number;

  @IsInt()
  provinceId: number;

  @IsOptional()
  @IsBoolean()
  isActive: boolean = true;
}

export class CreateBusinessesDto {
  @IsString()
  fullName: string;

  @IsString()
  phone: string;

  @IsString()
  taxCode: string;

  @IsEmail({}, { message: 'Email không đúng định dạng' })
  email: string;

  @IsString()
  address: string;

  @IsInt()
  ownerId: number;

  @IsInt({ each: true })
  @IsOptional()
  vehicles?: number[];

  @IsInt()
  wardId: number;

  @IsInt()
  provinceId: number;

  @IsOptional()
  @IsBoolean()
  isActive: boolean = true;
}

export class AssignStaffDto {
  @IsInt({ each: true })
  @IsArray()
  @ArrayNotEmpty()
  userIds: number[];
}

export class AssignVehicleDto {
  @IsInt({ each: true })
  @IsArray()
  @ArrayNotEmpty()
  vehicleIds: number[];
}
