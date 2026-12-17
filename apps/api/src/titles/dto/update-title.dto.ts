import { PartialType } from '@nestjs/swagger';
import { CreateTitleDto } from './create-title.dto.js';

export class UpdateTitleDto extends PartialType(CreateTitleDto) {}
