import { Injectable, NotFoundException } from '@nestjs/common';
import { MedicalProfileDataService } from './medicalprofile.data-service.js';
import {
  ResponseMedicalProfile,
  UpdateMedicalProfile,
} from './entities/medicalprofile.entity.js';

@Injectable()
export class MedicalProfileService {
  constructor(
    private readonly medicalProfileDataService: MedicalProfileDataService,
  ) {}

  async findOne(
    petId: number,
    userId: number,
  ): Promise<ResponseMedicalProfile> {
    const profile = await this.medicalProfileDataService.findOne(petId, userId);
    if (!profile) {
      throw new NotFoundException('Medical profile not found');
    }
    return profile;
  }

  async update(
    petId: number,
    userId: number,
    data: UpdateMedicalProfile,
  ): Promise<ResponseMedicalProfile> {
    const profile = await this.medicalProfileDataService.findOne(petId, userId);
    if (!profile) {
      throw new NotFoundException('Medical profile not found');
    }
    return await this.medicalProfileDataService.update(petId, data);
  }
}
