import dotenv from "dotenv";
import { ENVIRONMENT } from "../types/types.env";

const mode: ENVIRONMENT = "dev";

if (mode === "dev") {
  dotenv.config({ path: `./.env.${mode}` });
} else {
  dotenv.config();
}

export const ENV = {
  MODE: mode,

  PORT: process.env.PORT,

  DB_PORT: Number(process.env.DB_PORT),
  DB_HOST: process.env.DB_HOST!,
  DB_USER_NAME: process.env.DB_USER_NAME!,
  DB_USER_PASSWORD: process.env.DB_USER_PASSWORD!,
  DB_NAME: process.env.DB_NAME!,

  BREVO_API_KEY: process.env.BREVO_API_KEY!,

  SECRET_AUTH_KEY: process.env.SECRET_AUTH_KEY!,
};
