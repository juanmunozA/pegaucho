const express = require("express");
const router = express.Router();
const { Machine } = require("../models");
const { authMiddleware, roleRequired } = require("../middleware/auth");

// Listar todas las máquinas
router.get("/", authMiddleware, async (req, res) => {
  try {
    const machines = await Machine.findAll();
    return res.json(machines);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
});

// Crear una nueva máquina
router.post("/", authMiddleware, roleRequired("Admin"), async (req, res) => {
  const { name, location, status } = req.body;
  try {
    const machine = await Machine.create({ name, location, status });
    return res.status(201).json(machine);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
});

// Actualizar una máquina
router.put("/:id", authMiddleware, roleRequired("Admin"), async (req, res) => {
  const { id } = req.params;
  const { name, location, status } = req.body;
  try {
    const machine = await Machine.findByPk(id);
    if (!machine) {
      return res.status(404).json({ message: "Machine not found" });
    }
    machine.name = name || machine.name;
    machine.location = location || machine.location;
    machine.status = status || machine.status;
    await machine.save();
    return res.json(machine);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
});

// Eliminar una máquina
router.delete("/:id", authMiddleware, roleRequired("Admin"), async (req, res) => {
  const { id } = req.params;
  try {
    const machine = await Machine.findByPk(id);
    if (!machine) {
      return res.status(404).json({ message: "Machine not found" });
    }
    await machine.destroy();
    return res.status(204).send();
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
});

module.exports = router;