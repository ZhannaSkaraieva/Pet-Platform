import { PartialType } from '@nestjs/swagger';
import { CreateAchievementDto } from './create-achievement.dto.js';

export class UpdateAchievementDto extends PartialType(CreateAchievementDto) {}
