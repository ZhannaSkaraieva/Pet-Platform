import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateAllergieDto {
  @IsString()
  @IsNotEmpty()
  name: string;
}
