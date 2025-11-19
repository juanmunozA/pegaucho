module.exports = (sequelize, DataTypes) => {
  return sequelize.define(
    "MaintenanceOrder",
    {
      id: { 
        type: DataTypes.UUID, 
        defaultValue: DataTypes.UUIDV4, 
        primaryKey: true 
      },
      machineId: { 
        type: DataTypes.UUID, 
        allowNull: false 
      },
      requestedById: { 
        type: DataTypes.UUID 
      },
      description: { 
        type: DataTypes.TEXT 
      },
      status: { 
        type: DataTypes.STRING, 
        defaultValue: "Open",
        validate: { isIn: [["Open", "InProgress", "Completed", "Cancelled"]] }
      },
      createdAt: { 
        type: DataTypes.DATE, 
        defaultValue: DataTypes.NOW 
      },
      completedAt: { 
        type: DataTypes.DATE 
      }
    },
    {
      tableName: "maintenance_orders",
      timestamps: false
    }
  );
};
