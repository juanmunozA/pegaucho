const { Sequelize, DataTypes } = require("sequelize");
const sequelize = require("../config/db");

// Cargar modelos ejecutando sus funciones
const User = require("./user.model"); // este ya viene como modelo ready

const InventoryItem = require("./inventoryItem.model")(sequelize, DataTypes);
const InventoryMovement = require("./inventoryMovement.model")(sequelize, DataTypes);
const ProductionOrder = require("./productionOrder.model")(sequelize, DataTypes);
const Batch = require("./batch.model")(sequelize, DataTypes);
const QualityInspection = require("./qualityInspection.model")(sequelize, DataTypes);
const Machine = require("./machine.model")(sequelize, DataTypes);
const MaintenanceOrder = require("./maintenanceOrder.model")(sequelize, DataTypes);

// Asociaciones
InventoryItem.hasMany(InventoryMovement, { foreignKey: "inventoryItemId" });
InventoryMovement.belongsTo(InventoryItem, { foreignKey: "inventoryItemId" });

ProductionOrder.hasMany(Batch, { foreignKey: "productionOrderId" });
Batch.belongsTo(ProductionOrder, { foreignKey: "productionOrderId" });

Batch.hasMany(QualityInspection, { foreignKey: "batchId" });
QualityInspection.belongsTo(Batch, { foreignKey: "batchId" });

Machine.hasMany(MaintenanceOrder, { foreignKey: "machineId" });
MaintenanceOrder.belongsTo(Machine, { foreignKey: "machineId" });

// Exportar modelos
module.exports = {
  sequelize,
  User,
  InventoryItem,
  InventoryMovement,
  ProductionOrder,
  Batch,
  QualityInspection,
  Machine,
  MaintenanceOrder,
};
