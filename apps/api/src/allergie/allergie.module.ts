import { Module } from '@nestjs/common';
import { AllergieService } from './allergie.service.js';
import { AllergieController } from './allergie.controller.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { AllergieDataService } from './allergie.data-service.js';
import { PrismaModule } from '../prisma/prisma.module.js';

@Module({
  imports: [PrismaModule],
  controllers: [AllergieController],
  providers: [AllergieService, AllergieDataService],
})
export class AllergieModule {}
