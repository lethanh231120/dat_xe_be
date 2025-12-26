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
  phone;

  @IsString()
  password;

  @IsOptional()
  @IsString()
  avatar;

  @IsString()
  name;

  @IsInt()
  rule;

  @IsOptional()
  @IsBoolean()
  isActive;
}
