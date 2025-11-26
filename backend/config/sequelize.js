import { Sequelize } from "sequelize";

export const sequelize = new Sequelize(
  process.env.SQL_DB,
  process.env.SQL_USER,
  process.env.SQL_PASS,
  {
    host: process.env.SQL_HOST,
    dialect: "mysql",       // or postgres
    logging: false,
  }
);

export const connectSQL = async () => {
  try {
    await sequelize.authenticate();
    console.log("SQL Connected");
  } catch (error) {
    console.log("SQL Error:", error);
  }
};
