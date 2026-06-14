import { sign, verify } from "jsonwebtoken";
import { ENV } from "../config/env";
import { AuthPayload } from "../types/express.types";

class AuthenticationService {
  constructor() {}

  static generateAccessToken(data: object) {
    try {
      return sign(data, ENV.SECRET_AUTH_KEY, {
        expiresIn: "15m",
      });
    } catch (error) {
      throw error;
    }
  }

  static verifyAccessToken(token: string): AuthPayload {
    try {
      return verify(token, ENV.SECRET_AUTH_KEY) as AuthPayload;
    } catch (error) {
      throw error;
    }
  }
}

export default AuthenticationService;
