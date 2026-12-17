import { PartialType } from '@nestjs/swagger';
import { CreateImmunizationDto } from './create-immunization.dto.js';

export class UpdateImmunizationDto extends PartialType(CreateImmunizationDto) {}
