import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { MedicalProfileService } from './medicalprofile.service.js';
import { CreateMedicalProfileDto } from './dto/create-medicalprofile.dto.js';
import { UpdateMedicalProfileDto } from './dto/update-medicalprofile.dto.js';
import { CurrentUser } from '@nestjs/authentication';
import { ResponseMedicalProfileDto } from './dto/response-medicalprofile.dto.js';

@Controller('pets/:petId/medical-profile')
export class MedicalProfileController {
  constructor(private readonly medicalProfileService: MedicalProfileService) {}

  @Post()
  create(
    @Param('petId') petId: number,
    @CurrentUser() userId: number,
    @Body() dto: CreateMedicalProfileDto,
  ): Promise<ResponseMedicalProfileDto> {
    return this.medicalProfileService.create(petId, userId, dto);
  }

  @Get(':id')
  findOne(
    @Param('id') id: number,
    @Param('petId') petId: number,
    @CurrentUser() userId: number,
  ): Promise<ResponseMedicalProfileDto | null> {
    return this.medicalProfileService.findOne(+id, petId, userId);
  }

  @Patch(':id')
  update(
    @Param('id') id: number,
    @Param('petId') petId: number,
    @CurrentUser() userId: number,
    @Body() dto: UpdateMedicalProfileDto,
  ): Promise<ResponseMedicalProfileDto | null> {
    return this.medicalProfileService.update(+id, petId, userId, dto);
  }

  @Delete(':id')
  remove(
    @Param('id') id: number,
    @Param('petId') petId: number,
    @CurrentUser() userId: number,
  ) {
    return this.medicalProfileService.remove(+id, petId, userId);
  }
}
