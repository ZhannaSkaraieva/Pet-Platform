import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { PetdocumentsService } from './petdocuments.service.js';
import { CreatePetdocumentDto } from './dto/create-petdocument.dto.js';
import { UpdatePetdocumentDto } from './dto/update-petdocument.dto.js';
import { ApiBearerAuth } from '@nestjs/swagger';
@ApiBearerAuth()
@Controller('petdocuments')
export class PetdocumentsController {
  constructor(private readonly petdocumentsService: PetdocumentsService) {}

  @Post()
  create(@Body() createPetdocumentDto: CreatePetdocumentDto) {
    return this.petdocumentsService.create(createPetdocumentDto);
  }

  @Get()
  findAll() {
    return this.petdocumentsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.petdocumentsService.findOne(+id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updatePetdocumentDto: UpdatePetdocumentDto,
  ) {
    return this.petdocumentsService.update(+id, updatePetdocumentDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.petdocumentsService.remove(+id);
  }
}
