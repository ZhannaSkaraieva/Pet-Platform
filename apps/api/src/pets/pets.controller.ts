import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
} from '@nestjs/common';
import { PetsService } from './pets.service.js';
import { CreatePetDto } from './dto/create-pet.dto.js';
import { UpdatePetDto } from './dto/update-pet.dto.js';
import { ResponsePetDto } from './dto/response-pet.dto.js';
import { CurrentUser } from '@nestjs/authentication';
import { ApiBearerAuth } from '@nestjs/swagger';
@ApiBearerAuth()
@Controller('pets')
export class PetsController {
  constructor(private readonly petsService: PetsService) {}

  @Post()
  async createNewPet(
    @Body() dto: CreatePetDto,
    @CurrentUser('id', ParseIntPipe) userId: number,
  ): Promise<ResponsePetDto> {
    const pet = await this.petsService.createNewPet(dto, userId);
    return new ResponsePetDto(pet);
  }

  @Get()
  async findAllPets(
    @CurrentUser('id', ParseIntPipe) userId: number,
  ): Promise<ResponsePetDto[]> {
    const pets = await this.petsService.findAllPets(userId);
    return pets.map((pet) => new ResponsePetDto(pet));
  }

  @Get(':petId')
  async findOnePetById(
    @Param('petId', ParseIntPipe) id: number,
    @CurrentUser('id', ParseIntPipe) userId: number,
  ): Promise<ResponsePetDto> {
    const pet = await this.petsService.findOnePetById(id, userId);
    return new ResponsePetDto(pet);
  }

  @Patch(':petId')
  async updatePet(
    @Param('petId', ParseIntPipe) id: number,
    @Body() dto: UpdatePetDto,
    @CurrentUser('id', ParseIntPipe) userId: number,
  ): Promise<ResponsePetDto> {
    const pet = await this.petsService.updatePet(id, dto, userId);
    return new ResponsePetDto(pet);
  }

  @Delete(':petId')
  async removePet(
    @Param('petId', ParseIntPipe) id: number,
    @CurrentUser('id', ParseIntPipe) userId: number,
  ): Promise<ResponsePetDto> {
    return await this.petsService.removePet(id, userId);
  }
}
