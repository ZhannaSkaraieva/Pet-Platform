export interface UserResponse {
  id: number;
  email: string;
  isVerified: boolean;
}

export interface UserCreate {
  email: string;
  password: string;
}

export interface UserUpdate {
  //isVerified?: boolean;
}

export interface FindUsers {
  id?: number;
  email?: string;
  isVerified?: boolean;
}
