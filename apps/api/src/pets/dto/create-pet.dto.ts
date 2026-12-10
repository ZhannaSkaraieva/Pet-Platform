import {
  IsDate,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUrl,
} from 'class-validator';
import { Gender, Species } from '../../generated/prisma/client.js';
import { Type } from 'class-transformer';

export class CreatePetDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsUrl()
  @IsOptional()
  photoUrl: string;

  @IsEnum(Gender)
  @IsNotEmpty()
  gender: Gender;

  @IsEnum(Species)
  @IsNotEmpty()
  species: Species;

  @IsString()
  @IsNotEmpty()
  breed: string;

  @Type(() => Date)
  @IsNotEmpty()
  @IsDate()
  dateOfBirth: Date;

  @IsString()
  @IsOptional()
  description: string;
}
