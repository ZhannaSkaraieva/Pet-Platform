import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { Prisma } from '../generated/prisma/client.js';
import { Immunization } from '../generated/prisma/client.js';

@Injectable()
export class ImmunizationDataService {
  constructor(private readonly prisma: PrismaService) {}

  async findMedicalProfile(
    petId: number,
    medicalProfileId: number,
    userId: number,
  ): Promise<boolean> {
    const count = await this.prisma.medicalProfile.count({
      where: {
        id: medicalProfileId,
        petId,
        pet: { userId },
      },
    });
    return count > 0;
  }

  async create(
    medicalProfileId: number,
    data: Omit<Prisma.ImmunizationCreateInput, 'medicalProfile'>,
  ): Promise<Immunization> {
    return await this.prisma.immunization.create({
      data: {
        ...data,
        medicalProfile: {
          connect: {
            id: medicalProfileId,
          },
        },
      },
    });
  }

  async findAll(medicalProfileId: number): Promise<Immunization[]> {
    return await this.prisma.immunization.findMany({
      where: {
        medicalProfileId,
      },
    });
  }

  async findOne(
    id: number,
    petId: number,
    medicalProfileId: number,
    userId: number,
  ): Promise<Immunization | null> {
    return await this.prisma.immunization.findUnique({
      where: {
        id,
        medicalProfileId,
        medicalProfile: {
          petId,
          pet: {
            userId,
          },
        },
      },
    });
  }

  async update(
    id: number,
    data: Omit<Prisma.ImmunizationUpdateInput, 'medicalProfile'>,
  ): Promise<Immunization> {
    return await this.prisma.immunization.update({
      where: { id },
      data,
    });
  }

  async remove(id: number) {
    return await this.prisma.immunization.delete({
      where: { id },
    });
  }
}
