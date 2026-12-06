import { Injectable } from '@nestjs/common';
import { MedicalProfile, Prisma } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { UpdateMedicalProfile } from './entities/medicalprofile.entity.js';

@Injectable()
export class MedicalProfileDataService {
  constructor(private readonly prisma: PrismaService) {}
  async create(
    petId: number,
    userId: number,
    data: Omit<Prisma.MedicalProfileCreateInput, 'user' | 'pet'>,
  ): Promise<MedicalProfile> {
    return await this.prisma.medicalProfile.create({
      data: {
        ...data,
        pet: { connect: { id: petId } },
        user: { connect: { id: userId } },
      },
    });
  }

  //   findAll() {
  //     return `This action returns all medicalprofiles`;
  //   }

  async findOne(
    id: number,
    petId: number,
    userId: number,
  ): Promise<MedicalProfile | null> {
    return await this.prisma.medicalProfile.findUnique({
      where: { id: id, petId: petId, userId: userId },
    });
  }

  async update(
    id: number,
    petId: number,
    userId: number,
    data: Prisma.MedicalProfileUpdateInput,
  ): Promise<MedicalProfile> {
    return await this.prisma.medicalProfile.update({
      where: {
        id: id,
        petId: petId,
        userId: userId,
      },
      data: data,
    });
  }

  async remove(
    id: number,
    petId: number,
    userId: number,
  ): Promise<MedicalProfile> {
    return await this.prisma.medicalProfile.delete({
      where: {
        id: id,
        petId: petId,
        userId: userId,
      },
    });
  }
}
