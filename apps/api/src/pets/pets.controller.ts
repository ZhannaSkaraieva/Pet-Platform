import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { PetsService } from './pets.service.js';
import { CreatePetDto } from './dto/create-pet.dto.js';
import { UpdatePetDto } from './dto/update-pet.dto.js';
import { ResponsePetDto } from './dto/response-pet.dto.js';
import { CurrentUser } from '@nestjs/authentication';
import { UserResponseDto } from '../users/dto/user-response.dto.js';

@Controller('pets')
export class PetsController {
  constructor(private readonly petsService: PetsService) {}

  @Post()
  async createNewPet(
    @Body() dto: CreatePetDto,
    @CurrentUser() userId: number,
  ): Promise<ResponsePetDto> {
    return await this.petsService.createNewPet(dto, userId);
  }

  @Get()
  async findAllPets(@CurrentUser() userId: number): Promise<ResponsePetDto[]> {
    const pets = await this.petsService.findAllPets(userId);
    return pets.map((pet) => new ResponsePetDto(pet));
  }

  @Get(':id')
  async findOnePetById(
    @Param('id') id: number,
    @CurrentUser() userId: number,
  ): Promise<ResponsePetDto> {
    return await this.petsService.findOnePetById(id, userId);
  }

  @Patch(':id')
  async updatePet(
    @Param('id') id: number,
    @Body() updatePetDto: UpdatePetDto,
    @CurrentUser() userId: number,
  ): Promise<ResponsePetDto> {
    return await this.petsService.updatePet(id, updatePetDto, userId);
  }

  @Delete(':id')
  async removePet(
    @Param('id') id: number,
    @CurrentUser() userId: number,
  ): Promise<ResponsePetDto> {
    return await this.petsService.removePet(id, userId);
  }
}
