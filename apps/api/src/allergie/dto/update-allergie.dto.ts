import { PartialType } from '@nestjs/mapped-types';
import { CreateAllergieDto } from './create-allergie.dto.js';

export class UpdateAllergieDto extends PartialType(CreateAllergieDto) {}
