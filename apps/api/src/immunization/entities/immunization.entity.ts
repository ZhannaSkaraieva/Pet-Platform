import { VaccineType } from '../../generated/prisma/client.js';

export interface CreateImmunization {
  name: string;
  vaccineType: VaccineType;
  administeredAt: Date;
  validityMonths?: number | null;
}

export interface UpdateImmunization {
  id: number;
  name: string;
  vaccineType: VaccineType;
  administeredAt: Date;
  validityMonths?: number | null;
  nextDueAt?: Date | null;
  dueSoonMonths: number;
}

export interface ResponseImmunization {
  id: number;
  name: string;
  vaccineType: VaccineType;
  administeredAt: Date;
  validityMonths?: number | null;
  nextDueAt?: Date | null;
  dueSoonMonths: number;
  medicalProfileId: number;
}
