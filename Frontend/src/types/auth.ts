export type UserRole = 'tourist' | 'agency' | 'guide' | 'admin';

export interface User {
  _id: string;
  fullname: string;
  email: string;
  username: string;
  role: UserRole;
  avatar?: string | { url: string };
  coverImage?: string;
  status?: string;
}

export interface AuthResponse {
  statusCode: number;
  data: {
    user: User;
    accessToken?: string;
    refreshToken?: string;
  };
  message: string;
  success: boolean;
}
