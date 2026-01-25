export interface JwtPayload {
  sub: number;
  email: string;
  userId: string;
  isAdmin: boolean;
  iat?: number;
  exp?: number;
}
