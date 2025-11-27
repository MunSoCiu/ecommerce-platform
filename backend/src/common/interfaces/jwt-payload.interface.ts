export interface JwtPayload {
  sub: number; // user id
  email: string; // email
  role: string; // role: 'admin' | 'user'
  iat?: number; // issued at
  exp?: number; // expiration
}
