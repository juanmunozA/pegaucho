const bcrypt = require("bcrypt");
require("dotenv").config();
const { sequelize, User } = require("../models");

(async () => {
  await sequelize.sync();
  const existing = await User.findOne({ where: { username: "admin" }});
  const hash = await bcrypt.hash("Admin123!", 10);

  if (existing) {
    // actualizar para asegurar compatibilidad con ambos nombres de campo
    existing.password = hash;
    existing.passwordHash = hash;
    await existing.save();
    console.log("Admin updated: admin / Admin123!");
    process.exit(0);
  }

  await User.create({
    username: "admin",
    email: "admin@pegaucho.com",
    password: hash,
    passwordHash: hash, // mantener ambos por compatibilidad
    role: "Admin"
  });

  console.log("Admin created: admin / Admin123!");
  process.exit(0);
})();
