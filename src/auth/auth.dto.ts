import {
  IsBoolean,
  IsInt,
  IsNumber,
  IsOptional,
  IsPhoneNumber,
  IsString,
} from 'class-validator';

export class RegisterUser {
  @IsPhoneNumber('VN', { message: 'Số điện thoại không hợp lệ' })
  phone;

  @IsString()
  password;

  @IsOptional()
  @IsString()
  avatar;

  @IsString()
  name;

  @IsInt()
  @IsOptional()
  rule?: number = 1;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean = false;
}

export class LoginDto {
  @IsPhoneNumber('VN', { message: 'Số điện thoại không hợp lệ' })
  phone;

  @IsString()
  password;
}

export class RefreshDto {
  @IsString()
  refreshToken;
}
