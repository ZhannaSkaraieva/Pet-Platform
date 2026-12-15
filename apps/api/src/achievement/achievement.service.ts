import { Injectable, NotFoundException } from '@nestjs/common';
import {
  CreateAchievement,
  ResponseAchievement,
  UpdateAchievement,
} from './entities/achievement.entity.js';
import { AchievementDataService } from './achievement.data-service.js';

@Injectable()
export class AchievementService {
  constructor(
    private readonly achievementDataService: AchievementDataService,
  ) {}

  private async findProfile(petId: number, userId: number): Promise<number> {
    const profile = await this.achievementDataService.findProfile(
      petId,
      userId,
    );
    if (!profile) {
      throw new NotFoundException('Profile not found');
    }
    return profile.id;
  }

  async create(
    petId: number,
    userId: number,
    data: CreateAchievement,
  ): Promise<ResponseAchievement> {
    const petProfileId = await this.findProfile(petId, userId);
    return await this.achievementDataService.create(petProfileId, data);
  }

  async findAll(petId: number, userId: number): Promise<ResponseAchievement[]> {
    const petProfileId = await this.findProfile(petId, userId);
    return await this.achievementDataService.findAll(petProfileId);
  }

  async findOne(
    id: number,
    petId: number,
    userId: number,
  ): Promise<ResponseAchievement> {
    const petProfileId = await this.findProfile(petId, userId);
    const achievement = await this.achievementDataService.findOne(
      id,
      petProfileId,
    );
    if (!achievement) {
      throw new NotFoundException('Achievement not found');
    }
    return achievement;
  }

  async update(
    id: number,
    petId: number,
    userId: number,
    data: UpdateAchievement,
  ): Promise<ResponseAchievement> {
    await this.findOne(id, petId, userId);
    return await this.achievementDataService.update(id, data);
  }

  async remove(
    id: number,
    petId: number,
    userId: number,
  ): Promise<ResponseAchievement> {
    await this.findOne(id, petId, userId);
    return await this.achievementDataService.remove(id);
  }
}
