import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { Prisma } from '../generated/prisma/client.js';
import { Immunization } from '../generated/prisma/client.js';

@Injectable()
export class ImmunizationDataService {
  constructor(private readonly prisma: PrismaService) {}

  async findMedProfile(
    petId: number,
    userId: number,
  ): Promise<{ id: number } | null> {
    return await this.prisma.medicalProfile.findUnique({
      where: {
        petId,
        pet: { userId },
      },
      select: { id: true },
    });
  }

  async create(
    medicalProfileId: number,
    data: Omit<Prisma.ImmunizationCreateInput, 'medicalProfile'>,
  ): Promise<Immunization> {
    return await this.prisma.immunization.create({
      data: {
        ...data,
        medicalProfile: { connect: { id: medicalProfileId } },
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
    medicalProfileId: number,
  ): Promise<Immunization | null> {
    return await this.prisma.immunization.findUnique({
      where: {
        id,
        medicalProfileId,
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
