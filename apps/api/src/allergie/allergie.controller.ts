import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
} from '@nestjs/common';

import { CurrentUser } from '@nestjs/authentication';
import { CreateAllergieDto } from './dto/create-allergie.dto.js';
import { UpdateAllergieDto } from './dto/update-allergie.dto.js';
import { AllergieService } from './allergie.service.js';
import { ResponseAllergiaDTO } from './dto/response-allergie.dto.js';
import { ApiBearerAuth } from '@nestjs/swagger';
@ApiBearerAuth()
@Controller('pets/:petId/medicalprofile/allergies')
export class AllergieController {
  constructor(private readonly allergieService: AllergieService) {}

  @Post()
  async create(
    @Param('petId', ParseIntPipe) petId: number,
    @CurrentUser('id', ParseIntPipe) userId: number,
    @Body() dto: CreateAllergieDto,
  ): Promise<ResponseAllergiaDTO> {
    const allergie = await this.allergieService.create(petId, userId, dto);
    return new ResponseAllergiaDTO(allergie);
  }

  @Get()
  async findAll(
    @Param('petId', ParseIntPipe) petId: number,
    @CurrentUser('id', ParseIntPipe) userId: number,
  ): Promise<ResponseAllergiaDTO[]> {
    const allergies = await this.allergieService.findAll(petId, userId);
    return allergies.map((allergie) => new ResponseAllergiaDTO(allergie));
  }

  @Get(':allergieId')
  async findOne(
    @Param('allergieId', ParseIntPipe) id: number,
    @Param('petId', ParseIntPipe) petId: number,
    @CurrentUser('id', ParseIntPipe) userId: number,
  ): Promise<ResponseAllergiaDTO> {
    const allergie = await this.allergieService.findOne(id, petId, userId);
    return new ResponseAllergiaDTO(allergie);
  }

  @Patch(':allergieId')
  async update(
    @Param('allergieId', ParseIntPipe) id: number,
    @Param('petId', ParseIntPipe) petId: number,
    @CurrentUser('id', ParseIntPipe) userId: number,
    @Body() dto: UpdateAllergieDto,
  ): Promise<ResponseAllergiaDTO> {
    const allergie = await this.allergieService.update(id, petId, userId, dto);
    return new ResponseAllergiaDTO(allergie);
  }

  @Delete(':allergieId')
  async remove(
    @Param('allergieId', ParseIntPipe) id: number,
    @Param('petId', ParseIntPipe) petId: number,
    @CurrentUser('id', ParseIntPipe) userId: number,
  ): Promise<ResponseAllergiaDTO> {
    const allergie = await this.allergieService.remove(id, petId, userId);
    return new ResponseAllergiaDTO(allergie);
  }
}
