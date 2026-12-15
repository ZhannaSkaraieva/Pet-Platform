import { ResponceEvent } from '../entities/event.entity.js';

export class ResponceEventDto {
  id: number;
  title: string;
  photoUrl?: string | null;
  description?: string | null;
  date: Date;
  petId: number;
  createdAt: Date;
  updatedAt: Date;
  businessId: number;
  constructor(event: ResponceEvent) {
    this.id = event.id;
    this.title = event.title;
    this.photoUrl = event.photoUrl;
    this.description = event.description;
    this.date = event.date;
    this.petId = event.petId;
    this.createdAt = event.createdAt;
    this.updatedAt = event.updatedAt;
    this.businessId = event.businessId;
  }
}
