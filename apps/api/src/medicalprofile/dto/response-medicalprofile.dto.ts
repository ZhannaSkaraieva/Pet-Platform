import { ResponseMedicalProfile } from '../entities/medicalprofile.entity.js';

export class ResponseMedicalProfileDto {
  id: number;
  currentWeight?: number | null;
  petId: number;

  constructor(med: ResponseMedicalProfile) {
    this.id = med.id;
    this.currentWeight = med.currentWeight;
    this.petId = med.petId;
  }
}
