import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { Allergie, Prisma } from '../generated/prisma/client.js';

@Injectable()
export class AllergieDataService {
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
    data: Omit<Prisma.AllergieCreateInput, 'medicalProfile'>,
  ): Promise<Allergie> {
    return await this.prisma.allergie.create({
      data: {
        medicalProfileId,
        ...data,
      },
    });
  }

  async findAll(medicalProfileId: number): Promise<Allergie[]> {
    return await this.prisma.allergie.findMany({
      where: {
        medicalProfileId,
      },
    });
  }

  async findOne(
    id: number,
    medicalProfileId: number,
  ): Promise<Allergie | null> {
    return await this.prisma.allergie.findUnique({
      where: {
        id,
        medicalProfileId,
      },
    });
  }

  async update(
    id: number,
    data: Prisma.AllergieUpdateInput,
  ): Promise<Allergie> {
    return await this.prisma.allergie.update({
      where: { id },
      data,
    });
  }

  async remove(id: number) {
    return await this.prisma.allergie.delete({
      where: { id },
    });
  }
}
