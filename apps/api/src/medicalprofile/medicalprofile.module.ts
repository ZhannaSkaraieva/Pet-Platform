import { Module } from '@nestjs/common';
import { MedicalProfileService } from './medicalprofile.service.js';
import { MedicalProfileController } from './medicalprofile.controller.js';
import { MedicalProfileDataService } from './medicalprofile.data-service.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { PrismaModule } from '../prisma/prisma.module.js';

@Module({
  imports: [PrismaModule],
  controllers: [MedicalProfileController],
  providers: [MedicalProfileService, MedicalProfileDataService],
  exports: [MedicalProfileService],
})
export class MedicalProfileModule {}
