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
import { ImmunizationService } from './immunization.service.js';
import { CreateImmunizationDto } from './dto/create-immunization.dto.js';
import { UpdateImmunizationDto } from './dto/update-immunization.dto.js';
import { CurrentUser } from '@nestjs/authentication';
import { ResponseImmunizationDto } from './dto/response-immunization.dto.js';

@Controller('pets/:petId/medical-profile/:medicalProfileId/immunizations')
export class ImmunizationController {
  constructor(private readonly immunizationService: ImmunizationService) {}

  @Post()
  async create(
    @Param('petId', ParseIntPipe) petId: number,
    @Param('medicalProfileId', ParseIntPipe) medicalProfileId: number,
    @CurrentUser('id', ParseIntPipe) userId: number,
    @Body() dto: CreateImmunizationDto,
  ): Promise<ResponseImmunizationDto> {
    return await this.immunizationService.create(
      petId,
      medicalProfileId,
      userId,
      dto,
    );
  }

  @Get()
  async findAll(
    @Param('petId', ParseIntPipe) petId: number,
    @Param('medicalProfileId', ParseIntPipe) medicalProfileId: number,
    @CurrentUser('id', ParseIntPipe) userId: number,
  ): Promise<ResponseImmunizationDto[]> {
    console.log('USER:', userId);
    return [];
  }

  @Get(':id')
  async findOne(
    @Param('id', ParseIntPipe) id: number,
    @Param('petId', ParseIntPipe) petId: number,
    @Param('medicalProfileId', ParseIntPipe) medicalProfileId: number,
    @CurrentUser('id', ParseIntPipe) userId: number,
  ): Promise<ResponseImmunizationDto> {
    return await this.immunizationService.findOne(
      id,
      petId,
      medicalProfileId,
      userId,
    );
  }

  @Patch(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Param('petId', ParseIntPipe) petId: number,
    @Param('medicalProfileId', ParseIntPipe) medicalProfileId: number,
    @CurrentUser('id', ParseIntPipe) userId: number,
    @Body() updateImmunizationDto: UpdateImmunizationDto,
  ): Promise<ResponseImmunizationDto> {
    return await this.immunizationService.update(
      id,
      petId,
      medicalProfileId,
      userId,
      updateImmunizationDto,
    );
  }

  @Delete(':id')
  async remove(
    @Param('id', ParseIntPipe) id: number,
    @Param('petId', ParseIntPipe) petId: number,
    @Param('medicalProfileId', ParseIntPipe) medicalProfileId: number,
    @CurrentUser('id', ParseIntPipe) userId: number,
  ): Promise<ResponseImmunizationDto> {
    return await this.immunizationService.remove(
      id,
      petId,
      medicalProfileId,
      userId,
    );
  }
}
