import { PartialType } from '@nestjs/swagger';
import { CreatePetdocumentDto } from './create-petdocument.dto.js';

export class UpdatePetdocumentDto extends PartialType(CreatePetdocumentDto) {}
