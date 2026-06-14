import { Sequelize } from "sequelize";
import { Client, ClientBase } from "pg";
import { ENV } from "./env";

const client = new Client({
  port: ENV.DB_PORT,
  host: ENV.DB_HOST,
  user: ENV.DB_USER_NAME,
  password: ENV.DB_USER_PASSWORD,
  database: "postgres",
});

export const db = new Sequelize(
  ENV.DB_NAME,
  ENV.DB_USER_NAME,
  ENV.DB_USER_PASSWORD,
  {
    port: ENV.DB_PORT,
    host: ENV.DB_HOST,
    dialect: "postgres",
    logging: false,
  },
);

(async () => {
  try {
    await client.connect();
    const query = await client.query(
      `SELECT 1 FROM pg_database WHERE datname='${ENV.DB_NAME}'`,
    );
    if (query.rowCount === 0) {
      await client.query(`CREATE DATABASE "${ENV.DB_NAME}"`);
    }
    await db.authenticate();
    await db.sync();
    console.log("Postgres database connected successfully");
  } catch (error) {
    throw error;
  } finally {
    await client.end();
  }
})();
