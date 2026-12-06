export interface Profile {
  id: number;
  userId: number;
  firstName?: string | null;
  lastName?: string | null;
  phone?: string | null;
  country?: string | null;
  city?: string | null;
  address?: string | null;
}

export interface UpdateProfile {
  firstName?: string | null;
  lastName?: string | null;
  phone?: string | null;
  country?: string | null;
  city?: string | null;
  address?: string | null;
}
