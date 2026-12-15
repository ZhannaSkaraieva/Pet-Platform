export interface CreateAllergie {
  name: string;
}

export interface UpdateAllergie {
  name?: string;
}

export interface ResponseAllergie {
  id: number;
  name: string;
  createdAt: Date;
  updatedAt: Date;
}
