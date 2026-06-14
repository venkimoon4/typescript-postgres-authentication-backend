import { JwtPayload } from "jsonwebtoken";

export interface AuthPayload {
  id: string;
  fullName: string;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

declare global {
  namespace Express {
    interface Request {
      auth?: AuthPayload;
    }
  }
}

export {};
