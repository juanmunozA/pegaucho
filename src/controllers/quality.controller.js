const express = require("express");
const router = express.Router();
const { QualityInspection, Batch, InventoryItem } = require("../models");
const { authMiddleware, roleRequired } = require("../middleware/auth");
const { notifyToRole } = require("../services/notification.service");

// Registrar inspección
router.post("/inspections", authMiddleware, roleRequired("Inspector"), async (req, res) => {
  const { batchId, passed, observations } = req.body;
  const q = await QualityInspection.create({ batchId, inspectorId: req.user.id, passed, observations });
  // Actualizar estado del batch
  const batch = await Batch.findByPk(batchId);
  if (batch) {
    batch.status = passed ? "Approved" : "Rejected";
    await batch.save();
  }
  // Si aprobado -> actualizar inventario (simplificado: buscar item terminado por sku)
  if (passed) {
    // ejemplo: incrementar item terminado; aquí debes ajustar según tu modelo real
    // await inventoryService.adjust(...);
  }
  // Notificar al supervisor
  await notifyToRole("Supervisor", "quality:inspection", { batchId, passed, observations });
  res.json(q);
});

module.exports = router;
