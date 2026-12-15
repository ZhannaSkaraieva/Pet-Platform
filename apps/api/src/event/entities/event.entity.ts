export interface CreateEvent {
  title: string;
  photoUrl?: string | null;
  description?: string | null;
  date: Date;
  petId: number;
}

export interface Update {
  title: string;
  photoUrl?: string | null;
  description?: string | null;
  date: Date;
}

export interface ResponceEvent {
  id: number;
  title: string;
  photoUrl?: string | null;
  description?: string | null;
  date: Date;
  petId: number;
  createdAt: Date;
  updatedAt: Date;
  businessId: number;
}
