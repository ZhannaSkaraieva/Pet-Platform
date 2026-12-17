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
import { MedicalProfileService } from './medicalprofile.service.js';
import { CreateMedicalProfileDto } from './dto/create-medicalprofile.dto.js';
import { UpdateMedicalProfileDto } from './dto/update-medicalprofile.dto.js';
import { CurrentUser } from '@nestjs/authentication';
import { ResponseMedicalProfileDto } from './dto/response-medicalprofile.dto.js';
import { ApiBearerAuth } from '@nestjs/swagger';
@ApiBearerAuth()
@Controller('pets/:petId/medicalprofile')
export class MedicalProfileController {
  constructor(private readonly medicalProfileService: MedicalProfileService) {}

  @Get()
  async findOne(
    @Param('petId', ParseIntPipe) petId: number,
    @CurrentUser('id', ParseIntPipe) userId: number,
  ): Promise<ResponseMedicalProfileDto> {
    const medProfile = await this.medicalProfileService.findOne(petId, userId);
    return new ResponseMedicalProfileDto(medProfile);
  }

  @Patch()
  async update(
    @Param('petId', ParseIntPipe) petId: number,
    @CurrentUser('id', ParseIntPipe) userId: number,
    @Body() dto: UpdateMedicalProfileDto,
  ): Promise<ResponseMedicalProfileDto | null> {
    const medProfile = await this.medicalProfileService.update(
      petId,
      userId,
      dto,
    );
    return new ResponseMedicalProfileDto(medProfile);
  }
}
