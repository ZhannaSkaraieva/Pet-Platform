import { VaccineType } from '../../generated/prisma/client.js';
import { ResponseImmunization } from '../entities/immunization.entity.js';

export class ResponseImmunizationDto {
  id: number;
  name: string;
  vaccineType: VaccineType;
  administeredAt: Date;
  validityMonths?: number | null;
  nextDueAt?: Date | null; // считается на сервере
  dueSoonMonths: number; // считается на сервере
  medicalProfileId: number;
  constructor(immunization: ResponseImmunization) {
    this.id = immunization.id;
    this.name = immunization.name;
    this.vaccineType = immunization.vaccineType;
    this.administeredAt = immunization.administeredAt;
    this.validityMonths = immunization.validityMonths;
    this.nextDueAt = immunization.nextDueAt;
    this.dueSoonMonths = immunization.dueSoonMonths;
    this.medicalProfileId = immunization.medicalProfileId;
  }
}
