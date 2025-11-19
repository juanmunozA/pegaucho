const express = require("express");
const router = express.Router();
// const bcrypt = require("bcrypt"); // ya no necesario para validación en texto plano
const jwt = require("jsonwebtoken");
const { User } = require("../models");
require("dotenv").config();

// Register (solo Admin o para seed)
router.post("/register", async (req, res) => {
  try {
    const { username, email, password, role } = req.body;
    if (!username || !email || !password || !role) return res.status(400).json({ message: "Faltan datos" });

    // Guardar contraseña en texto plano (INSECURE)
    const user = await User.create({ username, email, password, role });

    return res.json({ id: user.id, username: user.username, role: user.role });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
});

// Login
router.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ where: { username } });
    if (!user) return res.status(401).json({ message: "Usuario/clave inválidos" });

    // Comparación en texto plano
    if (password !== user.password) return res.status(401).json({ message: "Usuario/clave inválidos" });

    if (!process.env.JWT_SECRET) return res.status(500).json({ message: "JWT_SECRET no configurado" });

    const token = jwt.sign({ id: user.id, username: user.username, role: user.role }, process.env.JWT_SECRET, { expiresIn: "8h" });
    return res.json({ token, user: { id: user.id, username: user.username, role: user.role } });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
});

module.exports = router;
