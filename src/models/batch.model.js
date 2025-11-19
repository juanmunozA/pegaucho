module.exports = (sequelize, DataTypes) => {
  return sequelize.define(
    "Batch",
    {
      id: { 
        type: DataTypes.UUID, 
        defaultValue: DataTypes.UUIDV4, 
        primaryKey: true 
      },
      batchNumber: { 
        type: DataTypes.STRING, 
        allowNull: false 
      },
      productionOrderId: { 
        type: DataTypes.UUID, 
        allowNull: false 
      },
      quantity: { 
        type: DataTypes.INTEGER, 
        defaultValue: 0 
      },
      status: { 
        type: DataTypes.STRING, 
        defaultValue: "Pending",
        validate: { 
          isIn: [["Pending", "Produced", "Inspected", "Approved", "Rejected"]] 
        }
      }
    },
    {
      tableName: "batches",
      timestamps: false,
      indexes: [
        { unique: true, fields: ["batchNumber"] }
      ]
    }
  );
};
