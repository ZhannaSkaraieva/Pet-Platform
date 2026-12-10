import {
  IsDate,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';
import { VaccineType } from '../../generated/prisma/client.js';
import { Type } from 'class-transformer';

export class CreateImmunizationDto {
  @IsNotEmpty()
  @IsString()
  name: string;

  @IsEnum(VaccineType)
  @IsNotEmpty()
  vaccineType: VaccineType;

  @IsNotEmpty()
  @IsDate()
  @Type(() => Date)
  administeredAt: Date;

  @IsOptional()
  @IsInt()
  @Min(2)
  validityMonths?: number | null;
}
