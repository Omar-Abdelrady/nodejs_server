import "reflect-metadata";
import { Environment } from "./environment";
import { container } from "tsyringe";

const environment = container.resolve(Environment);

module.exports = {
  development: {
    username: environment.get("DB_USER"),
    password: environment.get("DB_PASS"),
    database: environment.get("DB_NAME"),
    host: environment.get("DB_HOST"),
    port: environment.get("DB_PORT"),
    dialect: "postgres",
  },
  test: {
    username: environment.get("DB_USER"),
    password: environment.get("DB_PASS"),
    database: environment.get("DB_NAME"),
    host: environment.get("DB_HOST"),
    port: environment.get("DB_PORT"),
    dialect: "postgres",
  },
  production: {
    username: environment.get("DB_USER"),
    password: environment.get("DB_PASS"),
    database: environment.get("DB_NAME"),
    host: environment.get("DB_HOST"),
    port: environment.get("DB_PORT"),
    dialect: "postgres",
  },
};
