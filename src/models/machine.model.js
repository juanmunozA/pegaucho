module.exports = (sequelize, DataTypes) => {
  return sequelize.define(
    "Machine",
    {
      id: { 
        type: DataTypes.UUID, 
        defaultValue: DataTypes.UUIDV4, 
        primaryKey: true 
      },
      name: { 
        type: DataTypes.STRING, 
        allowNull: false 
      },
      serialNumber: { 
        type: DataTypes.STRING 
      },
      hoursUsed: { 
        type: DataTypes.INTEGER, 
        defaultValue: 0 
      },
      maintenanceIntervalHours: { 
        type: DataTypes.INTEGER, 
        defaultValue: 100 
      },
      status: { 
        type: DataTypes.STRING, 
        defaultValue: "Ok",
        validate: { isIn: [["Ok", "Warning", "NeedsMaintenance", "Down"]] }
      }
    },
    {
      tableName: "machines",
      timestamps: false
    }
  );
};
