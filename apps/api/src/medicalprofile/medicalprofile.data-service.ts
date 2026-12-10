import { Injectable } from '@nestjs/common';
import { MedicalProfile, Prisma } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class MedicalProfileDataService {
  constructor(private readonly prisma: PrismaService) {}

  async findOne(petId: number, userId: number): Promise<MedicalProfile | null> {
    return await this.prisma.medicalProfile.findUnique({
      where: { petId, pet: { userId } },
    });
  }

  async update(
    petId: number,
    data: Prisma.MedicalProfileUpdateInput,
  ): Promise<MedicalProfile> {
    return await this.prisma.medicalProfile.update({
      where: {
        petId,
      },
      data,
    });
  }
}
