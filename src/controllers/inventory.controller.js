const express = require("express");
const router = express.Router();
const { InventoryItem, InventoryMovement } = require("../models");
const { authMiddleware, roleRequired } = require("../middleware/auth");
const { notifyToRole } = require("../services/notification.service");

// Listar items
router.get("/", authMiddleware, async (req, res) => {
  const items = await InventoryItem.findAll();
  res.json(items);
});

// Crear item (Admin/Supervisor)
router.post("/", authMiddleware, roleRequired("Admin","Supervisor"), async (req, res) => {
  const { sku, name, unit, quantity, minThreshold, location, supplier } = req.body;
  const item = await InventoryItem.create({ sku, name, unit, quantity, minThreshold, location, supplier });
  res.status(201).json(item);
});

// Ajustar (ingreso/salida) y crear movimiento — notifica si queda bajo threshold
router.post("/:id/adjust", authMiddleware, roleRequired("Admin","Supervisor"), async (req, res) => {
  const id = req.params.id;
  const { delta, reason } = req.body;
  const item = await InventoryItem.findByPk(id);
  if (!item) return res.status(404).json({ message: "Item no encontrado" });
  item.quantity = parseFloat(item.quantity) + parseFloat(delta);
  item.updatedAt = new Date();
  await item.save();
  await InventoryMovement.create({ inventoryItemId: item.id, quantity: delta, type: delta >= 0 ? "IN" : "OUT", reason, userId: req.user.id });
  // Notificación si bajo
  if (parseFloat(item.quantity) <= parseFloat(item.minThreshold)) {
    await notifyToRole("Supervisor", "inventory:low", { itemId: item.id, sku: item.sku, name: item.name, quantity: item.quantity });
  }
  res.json(item);
});

module.exports = router;
