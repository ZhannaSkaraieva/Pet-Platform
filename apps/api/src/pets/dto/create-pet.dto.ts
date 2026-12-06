import {
  IsDate,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUrl,
} from 'class-validator';
import { Gender, Species } from '../../generated/prisma/client.js';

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

  @IsNotEmpty()
  @IsDate()
  dateOfBirth: Date;

  @IsString()
  @IsOptional()
  description: string;
}
