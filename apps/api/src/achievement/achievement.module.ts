import { Module } from '@nestjs/common';
import { AchievementService } from './achievement.service.js';
import { AchievementController } from './achievement.controller.js';
import { PrismaModule } from '../prisma/prisma.module.js';
import { AchievementDataService } from './achievement.data-service.js';

@Module({
  imports: [PrismaModule],
  controllers: [AchievementController],
  providers: [AchievementService, AchievementDataService],
})
export class AchievementModule {}
