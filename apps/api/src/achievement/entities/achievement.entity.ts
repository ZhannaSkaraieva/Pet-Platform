export interface CreateAchievement {
  title: string;
  description?: string | null;
}

export interface UpdateAchievement {
  title?: string;
  description?: string | null;
}

export interface ResponseAchievement {
  id: number;
  title: string;
  description?: string | null;
  petId: number;
  createdAt: Date;
  updatedAt: Date;
}
