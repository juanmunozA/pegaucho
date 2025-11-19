const express = require("express");
const router = express.Router();
const SequelizeLib = require("sequelize");
const { ProductionOrder, Batch, sequelize } = require("../models");

// Crear nueva orden de producción, asignando orderNumber único
router.post("/", async (req, res) => {
  const t = await sequelize.transaction({ isolationLevel: SequelizeLib.Transaction.ISOLATION_LEVELS.SERIALIZABLE });
  try {
    // obtener el máximo orderNumber actual (puede ser string en tu esquema)
    const max = await ProductionOrder.max("orderNumber", { transaction: t });
    const next = max == null ? 1 : (parseInt(max, 10) + 1);

    const po = await ProductionOrder.create(
      {
        orderNumber: String(next),
        status: req.body.status || "Planned",
        createdById: req.body.createdById || null,
        // ...otros campos si los necesitas
      },
      { transaction: t }
    );

    await t.commit();
    return res.status(201).json(po);
  } catch (err) {
    await t.rollback();
    if (err.name === "SequelizeUniqueConstraintError") {
      return res.status(409).json({ message: "Order number conflict, try again" });
    }
    return res.status(500).json({ message: err.message });
  }
});

// Crear un nuevo batch asociado a una orden de producción
router.post("/:orderId/batches", async (req, res) => {
  const { orderId } = req.params; // ID de la orden de producción
  const { batchNumber, quantity } = req.body; // Datos enviados desde el frontend

  try {
    // Verificar si la orden de producción existe
    const productionOrder = await ProductionOrder.findByPk(orderId);
    if (!productionOrder) {
      return res.status(404).json({ message: "Production order not found" });
    }

    // Crear el batch asociado a la orden de producción
    const batch = await Batch.create({
      batchNumber,
      quantity,
      productionOrderId: orderId, // Relación con la orden de producción
      status: "Produced", // Estado inicial del batch
    });

    return res.status(201).json(batch); // Responder con el batch creado
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
});

module.exports = router;
