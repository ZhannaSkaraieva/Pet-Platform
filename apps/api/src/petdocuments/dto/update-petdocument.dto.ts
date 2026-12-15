import { PartialType } from '@nestjs/mapped-types';
import { CreatePetdocumentDto } from './create-petdocument.dto.js';

export class UpdatePetdocumentDto extends PartialType(CreatePetdocumentDto) {}
