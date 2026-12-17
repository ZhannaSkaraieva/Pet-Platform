import { ResponseAllergie } from '../entities/allergie.entity.js';

export class ResponseAllergiaDTO {
  id: number;
  name: string;
  createdAt: Date;
  updatedAt: Date;
  constructor(allergia: ResponseAllergie) {
    this.id = allergia.id;
    this.name = allergia.name;
    this.createdAt = allergia.createdAt;
    this.updatedAt = allergia.updatedAt;
  }
}
