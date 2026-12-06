import { PartialType } from '@nestjs/mapped-types';
import { CreateMedicalProfileDto } from './create-medicalprofile.dto.js';

export class UpdateMedicalProfileDto extends PartialType(
  CreateMedicalProfileDto,
) {}
