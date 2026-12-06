import { Gender, Species } from '../../generated/prisma/client.js';

export interface CreatePet {
  name: string;
  photoUrl?: string | null;
  gender: Gender;
  breed: string;
  species: Species;
  dateOfBirth: Date;
  description?: string | null;
}

export interface UpdatePet {
  name?: string;
  photoUrl?: string | null;
  gender?: Gender;
  breed?: string;
  species?: Species;
  dateOfBirth?: Date;
  description?: string | null;
}

export interface ResponsePet {
  id: number;
  name: string;
  photoUrl?: string | null;
  gender: Gender;
  breed: string;
  species: Species;
  dateOfBirth: Date;
  description?: string | null;
  userId: number;
}
