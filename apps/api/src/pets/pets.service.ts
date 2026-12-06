import { Injectable, NotFoundException } from '@nestjs/common';
import { PetsDataService } from './pets.data-service.js';
import { CreatePet, ResponsePet, UpdatePet } from './entities/pet.entity.js';
import { UpdatePetDto } from './dto/update-pet.dto.js';

@Injectable()
export class PetsService {
  constructor(private readonly petsDataService: PetsDataService) {}

  async createNewPet(data: CreatePet, userId: number): Promise<ResponsePet> {
    return await this.petsDataService.createNewPet(data, userId);
  }

  async findAllPets(userId: number): Promise<ResponsePet[]> {
    return await this.petsDataService.findAllPets(userId);
  }

  async findOnePetById(id: number, userId: number): Promise<ResponsePet> {
    const pet = await this.petsDataService.findOnePetById(id, userId);
    if (!pet) {
      throw new NotFoundException('Pet not found');
    }
    return pet;
  }

  async updatePet(
    id: number,
    data: UpdatePet,
    userId: number,
  ): Promise<ResponsePet> {
    const pet = await this.petsDataService.findOnePetById(id, userId);
    if (!pet) {
      throw new NotFoundException('Pet not found');
    }
    const updatePet = await this.petsDataService.updatePet(id, data, userId);
    return updatePet;
  }

  async removePet(id: number, userId: number): Promise<ResponsePet> {
    const pet = await this.petsDataService.findOnePetById(id, userId);
    if (!pet) {
      throw new NotFoundException('Pet not found');
    }
    return await this.petsDataService.removePet(id, userId);
  }
}
