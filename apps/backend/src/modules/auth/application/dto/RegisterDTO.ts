export interface RegisterDTO {
    name : string,
    email : string,
    password : string
};

export interface SafeUser {
  id: string;
  name: string;
  email: string;
}

export interface RegisterResult {
  user: SafeUser;
  accessToken: string;
  refreshToken: string;
}