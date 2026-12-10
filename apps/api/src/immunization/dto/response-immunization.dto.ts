import { VaccineType } from '../../generated/prisma/client.js';

export class ResponseImmunizationDto {
  id: number;
  name: string;
  vaccineType: VaccineType;
  administeredAt: Date;
  validityMonths?: number | null;
  nextDueAt?: Date | null; // считается на сервере
  dueSoonMonths: number; // считается на сервере
  medicalProfileId: number;
}
