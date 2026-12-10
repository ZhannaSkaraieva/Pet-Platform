import { Module } from '@nestjs/common';
import { ImmunizationService } from './immunization.service.js';
import { ImmunizationController } from './immunization.controller.js';
import { PrismaModule } from '../prisma/prisma.module.js';
import { ImmunizationDataService } from './immunization.data-service.js';

@Module({
  imports: [PrismaModule],
  controllers: [ImmunizationController],
  providers: [ImmunizationService, ImmunizationDataService],
})
export class ImmunizationModule {}
