import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { Pet, Prisma } from '../generated/prisma/client.js';
@Injectable()
export class PetsDataService {
  constructor(private readonly prisma: PrismaService) {}

  async createNewPet(
    data: Omit<Prisma.PetCreateInput, 'user'>,
    userId: number,
  ): Promise<Pet> {
    return await this.prisma.$transaction(async (tx) => {
      const newPet = await tx.pet.create({
        data: {
          name: data.name,
          photoUrl: data.photoUrl || null,
          gender: data.gender,
          species: data.species,
          breed: data.breed,
          dateOfBirth: data.dateOfBirth,
          description: data.description || null,
          user: { connect: { id: userId } },
        },
      });
      await tx.medicalProfile.create({
        data: { petId: newPet.id },
      });
      return newPet;
    });
  }

  async findAllPets(userId: number): Promise<Pet[]> {
    return await this.prisma.pet.findMany({
      where: {
        user: { id: userId },
      },
    });
  }

  async findOnePetById(id: number, userId: number): Promise<Pet | null> {
    return await this.prisma.pet.findUnique({
      where: {
        user: { id: userId },
        id: id,
      },
    });
  }

  async updatePet(id: number, data: Prisma.PetUpdateInput): Promise<Pet> {
    return await this.prisma.pet.update({
      where: { id, user: { id } },
      data: data,
    });
  }

  async removePet(id: number): Promise<Pet> {
    return await this.prisma.pet.delete({
      where: { id, user: { id } },
    });
  }
}
