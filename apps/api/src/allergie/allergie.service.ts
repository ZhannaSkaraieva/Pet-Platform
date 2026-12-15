import { Injectable, NotFoundException } from '@nestjs/common';
import { AllergieDataService } from './allergie.data-service.js';
import {
  CreateAllergie,
  ResponseAllergie,
  UpdateAllergie,
} from './entities/allergie.entity.js';

@Injectable()
export class AllergieService {
  constructor(private readonly allergiedataservice: AllergieDataService) {}

  private async findMedProfile(petId: number, userId: number): Promise<number> {
    const medProfile = await this.allergiedataservice.findMedProfile(
      petId,
      userId,
    );
    if (!medProfile) {
      throw new NotFoundException('Medical profile not found');
    }
    return medProfile.id;
  }

  async create(
    petId: number,
    userId: number,
    data: CreateAllergie,
  ): Promise<ResponseAllergie> {
    const medProfileId = await this.findMedProfile(petId, userId);
    return await this.allergiedataservice.create(medProfileId, data);
  }

  async findAll(petId: number, userId: number): Promise<ResponseAllergie[]> {
    const medProfileId = await this.findMedProfile(petId, userId);
    return await this.allergiedataservice.findAll(medProfileId);
  }

  async findOne(
    id: number,
    petId: number,
    userId: number,
  ): Promise<ResponseAllergie> {
    const medProfiles = await this.findMedProfile(petId, userId);
    const allergia = await this.allergiedataservice.findOne(medProfiles, id);
    if (!allergia) {
      throw new NotFoundException('Allergia not found');
    }
    return allergia;
  }

  async update(
    id: number,
    petId: number,
    userId: number,
    data: UpdateAllergie,
  ): Promise<ResponseAllergie> {
    const allergiaId = await this.findOne(id, petId, userId);
    return await this.allergiedataservice.update(id, data);
  }

  async remove(id: number, petId: number, userId: number) {
    const allergia = await this.findOne(id, petId, userId);
    return await this.allergiedataservice.remove(id);
  }
}
