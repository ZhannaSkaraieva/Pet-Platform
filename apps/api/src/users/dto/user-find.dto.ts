import { Transform } from 'class-transformer';
import { IsBoolean, IsEmail, IsNumber, IsOptional } from 'class-validator';

export class FindUsersDto {
  @IsOptional()
  @IsNumber()
  id?: number;

  @IsOptional()
  @IsEmail()
  email?: string;

  @IsOptional()
  @IsBoolean()
  @Transform(({ value }) => {
    if (value === 'true') return true;
    if (value === 'false') return false;
    return value;
  })
  isVerified?: boolean;
}
