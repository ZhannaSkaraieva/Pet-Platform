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
import { ApiBearerAuth } from '@nestjs/swagger';
@ApiBearerAuth()
@Controller('pets/:petId/medicalprofile/immunizations')
export class ImmunizationController {
  constructor(private readonly immunizationService: ImmunizationService) {}

  @Post()
  async create(
    @Param('petId', ParseIntPipe) petId: number,
    @CurrentUser('id', ParseIntPipe) userId: number,
    @Body() dto: CreateImmunizationDto,
  ): Promise<ResponseImmunizationDto> {
    const immunization = await this.immunizationService.create(
      petId,
      dto,
      userId,
    );
    return new ResponseImmunizationDto(immunization);
  }

  @Get()
  async findAll(
    @Param('petId', ParseIntPipe) petId: number,
    @CurrentUser('id', ParseIntPipe) userId: number,
  ): Promise<ResponseImmunizationDto[]> {
    const immunizations = await this.immunizationService.findAll(petId, userId);
    return immunizations.map(
      (immunization) => new ResponseImmunizationDto(immunization),
    );
  }

  @Get(':immunizationId')
  async findOne(
    @Param('immunizationId', ParseIntPipe) id: number,
    @Param('petId', ParseIntPipe) petId: number,
    @CurrentUser('id', ParseIntPipe) userId: number,
  ): Promise<ResponseImmunizationDto> {
    const immunization = await this.immunizationService.findOne(
      id,
      petId,
      userId,
    );
    return new ResponseImmunizationDto(immunization);
  }

  @Patch(':immunizationId')
  async update(
    @Param('immunizationId', ParseIntPipe) id: number,
    @Param('petId', ParseIntPipe) petId: number,
    @CurrentUser('id', ParseIntPipe) userId: number,
    @Body() dto: UpdateImmunizationDto,
  ): Promise<ResponseImmunizationDto> {
    const immunization = await this.immunizationService.update(
      id,
      petId,
      userId,
      dto,
    );
    return new ResponseImmunizationDto(immunization);
  }

  @Delete(':immunizationId')
  async remove(
    @Param('immunizationId', ParseIntPipe) id: number,
    @Param('petId', ParseIntPipe) petId: number,
    @CurrentUser('id', ParseIntPipe) userId: number,
  ): Promise<ResponseImmunizationDto> {
    const immunization = await this.immunizationService.remove(
      id,
      petId,
      userId,
    );
    return new ResponseImmunizationDto(immunization);
  }
}
