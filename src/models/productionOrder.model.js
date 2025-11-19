module.exports = (sequelize, DataTypes) => {
  return sequelize.define(
    "ProductionOrder",
    {
      id: { 
        type: DataTypes.UUID, 
        defaultValue: DataTypes.UUIDV4, 
        primaryKey: true 
      },
      orderNumber: { 
        type: DataTypes.STRING, 
        allowNull: false 
      },
      createdAt: { 
        type: DataTypes.DATE, 
        defaultValue: DataTypes.NOW 
      },
      status: { 
        type: DataTypes.STRING, 
        defaultValue: "Planned",
        validate: { 
          isIn: [["Planned", "InProgress", "ReadyForInspection", "Completed", "Cancelled"]] 
        }
      },
      createdById: { 
        type: DataTypes.UUID 
      }
    },
    {
      tableName: "production_orders",
      timestamps: false,
      indexes: [
        { unique: true, fields: ["orderNumber"] }
      ]
    }
  );
};
