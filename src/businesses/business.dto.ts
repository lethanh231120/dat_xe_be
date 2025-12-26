import { IsEmail, IsInt, IsString } from 'class-validator';

export class CreateBusinessDto {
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

  @IsInt()
  wardId: number;

  @IsInt()
  provinceId: number;
}
