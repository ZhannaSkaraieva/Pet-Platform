import { IsNumber, IsOptional, IsPositive } from 'class-validator';

export class CreateMedicalProfileDto {
  @IsNumber()
  @IsOptional()
  @IsPositive()
  currentWeight?: number | null;
}
