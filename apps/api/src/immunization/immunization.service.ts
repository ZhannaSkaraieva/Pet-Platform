import { Injectable, NotFoundException } from '@nestjs/common';
import { ImmunizationDataService } from './immunization.data-service.js';
import type {
  CreateImmunization,
  ResponseImmunization,
} from './entities/immunization.entity.js';
import { UpdateImmunizationDto } from './dto/update-immunization.dto.js';

@Injectable()
export class ImmunizationService {
  constructor(
    private readonly immunizationdataservice: ImmunizationDataService,
  ) {}

  private async findMedProfile(petId: number, userId: number): Promise<number> {
    const medProfile = await this.immunizationdataservice.findMedProfile(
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
    data: CreateImmunization,
    userId: number,
  ): Promise<ResponseImmunization> {
    const medProfileId = await this.findMedProfile(petId, userId);
    return await this.immunizationdataservice.create(medProfileId, data);
  }

  async findAll(
    petId: number,
    userId: number,
  ): Promise<ResponseImmunization[]> {
    const medProfileId = await this.findMedProfile(petId, userId);
    return await this.immunizationdataservice.findAll(medProfileId);
  }

  async findOne(
    id: number,
    petId: number,
    userId: number,
  ): Promise<ResponseImmunization> {
    const medProfiles = await this.findMedProfile(petId, userId);
    const immunization = await this.immunizationdataservice.findOne(
      medProfiles,
      id,
    );
    if (!immunization) {
      throw new NotFoundException('Immunization not found');
    }
    return immunization;
  }

  async update(
    id: number,
    petId: number,
    userId: number,
    data: UpdateImmunizationDto,
  ): Promise<ResponseImmunization> {
    const immunizationId = await this.findOne(id, petId, userId);
    return await this.immunizationdataservice.update(id, data);
  }

  async remove(id: number, petId: number, userId: number) {
    const immunization = await this.findOne(id, petId, userId);
    return await this.immunizationdataservice.remove(id);
  }
}
