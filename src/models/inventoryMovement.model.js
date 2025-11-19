module.exports = (sequelize, DataTypes) => {
  return sequelize.define(
    "InventoryMovement",
    {
      id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },

      // RELACIÓN CORRECTA CON InventoryItem
      inventoryItemId: { type: DataTypes.INTEGER, allowNull: false },

      quantity: { type: DataTypes.DECIMAL(18,3), allowNull: false },
      type: { 
        type: DataTypes.STRING, 
        allowNull: false, 
        validate: { isIn: [["IN", "OUT", "ADJUSTMENT"]] } 
      },
      reason: { type: DataTypes.TEXT },
      at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
      userId: { type: DataTypes.UUID }
    },
    {
      tableName: "inventory_movements",
      timestamps: false
    }
  );
};
