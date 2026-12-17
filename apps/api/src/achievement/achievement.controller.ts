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
import { AchievementService } from './achievement.service.js';
import { CreateAchievementDto } from './dto/create-achievement.dto.js';
import { UpdateAchievementDto } from './dto/update-achievement.dto.js';
import { CurrentUser } from '@nestjs/authentication';
import { ResponseAchievementDto } from './dto/response-achivement.dto.js';
import { ApiBearerAuth } from '@nestjs/swagger';

@ApiBearerAuth()
@Controller('pets/:petId/achievements')
export class AchievementController {
  constructor(private readonly achievementService: AchievementService) {}

  @Post()
  async create(
    @Param('petId', ParseIntPipe) petId: number,
    @CurrentUser('id', ParseIntPipe) userId: number,
    @Body() dto: CreateAchievementDto,
  ): Promise<ResponseAchievementDto> {
    const achievement = await this.achievementService.create(
      petId,
      userId,
      dto,
    );
    return new ResponseAchievementDto(achievement);
  }

  @Get()
  async findAll(
    @Param('petId', ParseIntPipe) petId: number,
    @CurrentUser('id', ParseIntPipe) userId: number,
  ): Promise<ResponseAchievementDto[]> {
    const achievements = await this.achievementService.findAll(petId, userId);
    return achievements.map(
      (achievement) => new ResponseAchievementDto(achievement),
    );
  }

  @Get(':achievementId')
  async findOne(
    @Param('achievementId', ParseIntPipe) id: number,
    @Param('petId', ParseIntPipe) petId: number,
    @CurrentUser('id', ParseIntPipe) userId: number,
  ): Promise<ResponseAchievementDto> {
    const achievement = await this.achievementService.findOne(
      id,
      petId,
      userId,
    );
    return new ResponseAchievementDto(achievement);
  }

  @Patch(':achievementId')
  async update(
    @Param('achievementId', ParseIntPipe) id: number,
    @Param('petId', ParseIntPipe) petId: number,
    @CurrentUser('id', ParseIntPipe) userId: number,
    @Body() dto: UpdateAchievementDto,
  ): Promise<ResponseAchievementDto> {
    const achievement = await this.achievementService.update(
      id,
      petId,
      userId,
      dto,
    );
    return new ResponseAchievementDto(achievement);
  }

  @Delete(':achievementId')
  async remove(
    @Param('achievementId', ParseIntPipe) id: number,
    @Param('petId', ParseIntPipe) petId: number,
    @CurrentUser('id', ParseIntPipe) userId: number,
  ) {
    const achievement = await this.achievementService.remove(id, petId, userId);
    return new ResponseAchievementDto(achievement);
  }
}
