import { Injectable } from '@nestjs/common';
import { MedicalProfileDataService } from './medicalprofile.data-service.js';
import {
  CreateMedicalProfile,
  ResponseMedicalProfile,
  UpdateMedicalProfile,
} from './entities/medicalprofile.entity.js';

@Injectable()
export class MedicalProfileService {
  constructor(
    private readonly medicalProfileDataService: MedicalProfileDataService,
  ) {}

  async create(
    petId: number,
    userId: number,
    data: CreateMedicalProfile,
  ): Promise<ResponseMedicalProfile> {
    return this.medicalProfileDataService.create(petId, userId, data);
  }

  async findOne(
    id: number,
    petId: number,
    userId: number,
  ): Promise<ResponseMedicalProfile> {
    const profile = await this.medicalProfileDataService.findOne(
      +id,
      petId,
      userId,
    );
    if (!profile) {
      throw new Error('Medical profile not found');
    }
    return profile;
  }

  async update(
    id: number,
    petId: number,
    userId: number,
    data: UpdateMedicalProfile,
  ): Promise<ResponseMedicalProfile> {
    const profile = await this.medicalProfileDataService.findOne(
      +id,
      petId,
      userId,
    );
    if (!profile) {
      throw new Error('Medical profile not found');
    }
    return await this.medicalProfileDataService.update(
      +id,
      petId,
      userId,
      data,
    );
  }

  async remove(id: number, petId: number, userId: number) {
    const profile = await this.medicalProfileDataService.findOne(
      +id,
      petId,
      userId,
    );
    if (!profile) {
      throw new Error('Medical profile not found');
    }
    return await this.medicalProfileDataService.remove(+id, petId, userId);
  }
}
