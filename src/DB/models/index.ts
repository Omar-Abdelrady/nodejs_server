import { Sequelize } from "sequelize";
import User from "./user";

export const initModels = (sequelize: Sequelize) => {
  User.initModel(sequelize);
  console.log("Models initialized successfully.");
};
