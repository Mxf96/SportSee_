export interface LoginResponse {
  token: string;
  userId: string;
}

export interface MockAuthUser extends LoginResponse {
  username: string;
  password: string;
}
