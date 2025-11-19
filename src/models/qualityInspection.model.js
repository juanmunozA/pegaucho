module.exports = (sequelize, DataTypes) => {
  return sequelize.define(
    "QualityInspection",
    {
      id: { 
        type: DataTypes.UUID, 
        defaultValue: DataTypes.UUIDV4, 
        primaryKey: true 
      },
      batchId: { 
        type: DataTypes.UUID, 
        allowNull: false 
      },
      inspectorId: { 
        type: DataTypes.UUID 
      },
      inspectedAt: { 
        type: DataTypes.DATE, 
        defaultValue: DataTypes.NOW 
      },
      passed: { 
        type: DataTypes.BOOLEAN 
      },
      observations: { 
        type: DataTypes.TEXT 
      }
    },
    {
      tableName: "quality_inspections",
      timestamps: false
    }
  );
};
