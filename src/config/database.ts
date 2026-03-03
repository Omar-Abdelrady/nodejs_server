import "reflect-metadata";
import { Options } from "sequelize";
import { Environment } from "./environment";
import { container } from "tsyringe";

const environment = container.resolve(Environment);

type NodeEnvironment = "development" | "test" | "production";

const buildConfig = (): Options => ({
    username: environment.get("DB_USER"),
    password: environment.get("DB_PASS"),
    database: environment.get("DB_NAME"),
    host: environment.get("DB_HOST"),
    port: environment.getNumber("DB_PORT", 5432),
    dialect: "postgres",
  });

const databaseConfig: Record<NodeEnvironment, Options> = {
  development: buildConfig(),
  test: buildConfig(),
  production: buildConfig(),
};

export default databaseConfig;
module.exports = databaseConfig;
