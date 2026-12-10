import { PartialType } from '@nestjs/mapped-types';
import { CreateImmunizationDto } from './create-immunization.dto.js';

export class UpdateImmunizationDto extends PartialType(CreateImmunizationDto) {}
