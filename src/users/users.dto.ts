import {
  IsBoolean,
  IsInt,
  IsNumber,
  IsOptional,
  IsPhoneNumber,
  IsString,
} from 'class-validator';

export class CreateUserDto {
  @IsPhoneNumber('VN', { message: 'Số điện thoại không hợp lệ' })
  phone: string;

  @IsString()
  password: string;

  @IsOptional()
  @IsString()
  avatar: string;

  @IsString()
  name: string;

  @IsInt()
  rule: number;

  @IsOptional()
  @IsBoolean()
  isActive: boolean;
}

export class UpdateUserDto {
  @IsOptional()
  @IsPhoneNumber('VN', { message: 'Số điện thoại không hợp lệ' })
  phone?: string;

  @IsOptional()
  @IsString()
  password?: string;

  @IsOptional()
  @IsString()
  avatar?: string;

  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsInt()
  rule?: number;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}

export class SearchUserDto {
  @IsOptional()
  @IsString()
  q?: string;
}
