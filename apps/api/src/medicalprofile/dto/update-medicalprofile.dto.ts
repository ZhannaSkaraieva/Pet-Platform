import { PartialType } from '@nestjs/swagger';
import { CreateMedicalProfileDto } from './create-medicalprofile.dto.js';

export class UpdateMedicalProfileDto extends PartialType(
  CreateMedicalProfileDto,
) {}
