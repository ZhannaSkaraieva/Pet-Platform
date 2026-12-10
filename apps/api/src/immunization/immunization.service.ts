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

  private async findMedicalProfile(
    petId: number,
    medicalProfileId: number,
    userId: number,
  ): Promise<void> {
    const medicalProfile =
      await this.immunizationdataservice.findMedicalProfile(
        petId,
        medicalProfileId,
        userId,
      );
    if (!medicalProfile) {
      throw new NotFoundException('Medical profile not found');
    }
  }

  async create(
    petId: number,
    medicalProfileId: number,
    userId: number,
    data: CreateImmunization,
  ): Promise<ResponseImmunization> {
    await this.findMedicalProfile(petId, medicalProfileId, userId);
    return await this.immunizationdataservice.create(medicalProfileId, data);
  }

  async findAll(
    petId: number,
    medicalProfileId: number,
    userId: number,
  ): Promise<ResponseImmunization[]> {
    await this.findMedicalProfile(petId, medicalProfileId, userId);
    return await this.immunizationdataservice.findAll(medicalProfileId);
  }

  async findOne(
    id: number,
    petId: number,
    medicalProfileId: number,
    userId: number,
  ): Promise<ResponseImmunization> {
    const immunization = await this.immunizationdataservice.findOne(
      id,
      petId,
      medicalProfileId,
      userId,
    );
    if (!immunization) {
      throw new NotFoundException('Immunization not found');
    }
    return immunization;
  }

  async update(
    id: number,
    petId: number,
    medicalProfileId: number,
    userId: number,
    data: UpdateImmunizationDto,
  ): Promise<ResponseImmunization> {
    const immunization = await this.immunizationdataservice.findOne(
      id,
      petId,
      medicalProfileId,
      userId,
    );
    if (!immunization) {
      throw new NotFoundException('Immunization not found');
    }
    return await this.immunizationdataservice.update(id, data);
  }

  async remove(
    id: number,
    petId: number,
    medicalProfileId: number,
    userId: number,
  ) {
    const immunization = await this.immunizationdataservice.findOne(
      id,
      petId,
      medicalProfileId,
      userId,
    );
    if (!immunization) {
      throw new NotFoundException('Immunization not found');
    }
    return await this.immunizationdataservice.remove(id);
  }
}
