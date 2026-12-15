import { ResponseAchievement } from '../entities/achievement.entity.js';

export class ResponseAchievementDto {
  id: number;
  title: string;
  description?: string | null;
  createdAt: Date;
  updatedAt: Date;
  petId: number;
  constructor(achievement: ResponseAchievement) {
    this.id = achievement.id;
    this.title = achievement.title;
    this.description = achievement.description;
    this.updatedAt = achievement.updatedAt;
    this.createdAt = achievement.createdAt;
    this.petId = achievement.petId;
  }
}
