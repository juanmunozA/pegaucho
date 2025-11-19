const express = require("express");
const router = express.Router();
const { MaintenanceOrder, Machine } = require("../models");
const { authMiddleware, roleRequired } = require("../middleware/auth");
const { notifyToRole } = require("../services/notification.service");

// Crear orden de mantenimiento
router.post("/orders", authMiddleware, roleRequired("Technician","Supervisor","Admin"), async (req, res) => {
  const { machineId, description } = req.body;
  const order = await MaintenanceOrder.create({ machineId, requestedById: req.user.id, description });
  // Notificar a Técnicos
  await notifyToRole("Technician", "maintenance:newOrder", { orderId: order.id, machineId });
  res.status(201).json(order);
});

// Marcar completada
router.post("/orders/:id/complete", authMiddleware, roleRequired("Technician"), async (req, res) => {
  const id = req.params.id;
  const order = await MaintenanceOrder.findByPk(id);
  if (!order) return res.status(404).json({ message: "Orden no encontrada" });
  order.status = "Completed";
  order.completedAt = new Date();
  await order.save();
  await notifyToRole("Supervisor", "maintenance:completed", { orderId: id });
  res.json(order);
});

module.exports = router;
