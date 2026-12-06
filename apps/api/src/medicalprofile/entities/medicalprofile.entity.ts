export interface CreateMedicalProfile {
  currentWeight?: number | null;
}

export interface UpdateMedicalProfile {
  currentWeight?: number | null;
}

export interface ResponseMedicalProfile {
  id: number;
  currentWeight?: number | null;
  petId: number;
}
