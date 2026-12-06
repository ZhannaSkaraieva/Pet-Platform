export interface SignUp {
  email: string;
  password: string;
}

export interface SignIn {
  email: string;
  password: string;
}

export interface RegisteredUser {
  id: number;
  email: string;
  isVerified: boolean;
}
