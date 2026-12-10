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

@Controller('pets/:petId/medical-profile')
export class MedicalProfileController {
  constructor(private readonly medicalProfileService: MedicalProfileService) {}

  @Get(':id')
  async findOne(
    @Param('petId', ParseIntPipe) petId: number,
    @CurrentUser('id', ParseIntPipe) userId: number,
  ): Promise<ResponseMedicalProfileDto> {
    const medicalProfile = await this.medicalProfileService.findOne(
      petId,
      userId,
    );
    return new ResponseMedicalProfileDto(medicalProfile);
  }

  @Patch(':id')
  async update(
    @Param('petId', ParseIntPipe) petId: number,
    @CurrentUser('id', ParseIntPipe) userId: number,
    @Body() dto: UpdateMedicalProfileDto,
  ): Promise<ResponseMedicalProfileDto | null> {
    const medicalProfile = await this.medicalProfileService.update(
      petId,
      userId,
      dto,
    );
    return new ResponseMedicalProfileDto(medicalProfile);
  }
}
