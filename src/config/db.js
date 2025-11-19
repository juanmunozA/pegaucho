const { Sequelize } = require("sequelize");
require("dotenv").config();

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASS,
  {
    host: process.env.DB_HOST || "localhost",
    dialect: process.env.DB_DIALECT || "mssql",
    logging: false,
    dialectOptions: {
      options: {
        trustServerCertificate: true, // necesario para SQL Server local
      }
    }
  }
);

module.exports = sequelize;
