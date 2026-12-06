import { Gender, Species } from '../../generated/prisma/client.js';
import { ResponsePet } from '../entities/pet.entity.js';

export class ResponsePetDto {
  id: number;
  name: string;
  photoUrl?: string | null;
  gender: Gender;
  breed: string;
  species: Species;
  dateOfBirth: Date;
  description?: string | null;
  userId: number;
  constructor(pet: ResponsePet) {
    this.id = pet.id;
    this.name = pet.name;
    this.photoUrl = pet.photoUrl;
    this.gender = pet.gender;
    this.breed = pet.breed;
    this.species = pet.species;
    this.dateOfBirth = pet.dateOfBirth;
    this.description = pet.description;
    this.userId = pet.userId;
  }
}
