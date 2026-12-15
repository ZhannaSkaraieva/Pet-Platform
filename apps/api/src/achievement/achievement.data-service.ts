import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { Achievement, Prisma } from '../generated/prisma/client.js';

@Injectable()
export class AchievementDataService {
  constructor(private readonly prisma: PrismaService) {}

  async findProfile(
    petId: number,
    userId: number,
  ): Promise<{ id: number } | null> {
    return await this.prisma.pet.findUnique({
      where: { id: petId, userId },
      select: { id: true },
    });
  }

  async create(
    petProfileId: number,
    data: Omit<Prisma.AchievementCreateInput, 'pet'>,
  ): Promise<Achievement> {
    return await this.prisma.achievement.create({
      data: {
        title: data.title,
        description: data.description,
        petId: petProfileId,
      },
    });
  }

  async findAll(petProfileId: number): Promise<Achievement[]> {
    return await this.prisma.achievement.findMany({
      where: { petId: petProfileId },
    });
  }

  async findOne(id: number, petProfileId: number): Promise<Achievement | null> {
    return await this.prisma.achievement.findUnique({
      where: { id, petProfileId },
    });
  }

  async update(
    id: number,
    data: Omit<Prisma.AchievementUpdateInput, 'pet'>,
  ): Promise<Achievement> {
    return await this.prisma.achievement.update({
      where: { id },
      data,
    });
  }

  async remove(id: number): Promise<Achievement> {
    return await this.prisma.achievement.delete({
      where: { id },
    });
  }
}
