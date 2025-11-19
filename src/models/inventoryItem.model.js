module.exports = (sequelize, DataTypes) => {
  const InventoryItem = sequelize.define(
    "InventoryItem",
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      sku: { type: DataTypes.STRING, allowNull: false },
      name: { type: DataTypes.STRING, allowNull: false },
      unit: { type: DataTypes.STRING },
      quantity: {
        type: DataTypes.DECIMAL(18, 3),
        allowNull: false,
        defaultValue: 0,
      },
      minThreshold: { type: DataTypes.DECIMAL(18, 3), defaultValue: 0 },
      location: { type: DataTypes.STRING },
      supplier: { type: DataTypes.STRING },
      updatedAt: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
    },
    {
      tableName: "inventory_items",
      timestamps: false,
      freezeTableName: true,
    }
  );

  return InventoryItem;
};
