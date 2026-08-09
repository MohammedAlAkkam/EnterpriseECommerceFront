export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
  user: AuthUser;
}


export interface AuthUser {
  id: number;
  name: string;
  email: string;
  roles: string[];
}