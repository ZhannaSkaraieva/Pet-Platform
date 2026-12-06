import { Module } from '@nestjs/common';
import { PetsService } from './pets.service.js';
import { PetsController } from './pets.controller.js';
import { PetsDataService } from './pets.data-service.js';
import { PrismaModule } from '../prisma/prisma.module.js';

@Module({
  imports: [PrismaModule],
  controllers: [PetsController],
  providers: [PetsService, PetsDataService],
})
export class PetsModule {}
