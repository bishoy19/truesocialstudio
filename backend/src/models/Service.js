import { DataTypes } from "sequelize";

/** Pure Sequelize schema definition for service studies. */
export function defineService(sequelize) {
  return sequelize.define("Service", {
    id: { type: DataTypes.INTEGER, primaryKey: true },
    name: DataTypes.STRING(100),
    category: DataTypes.STRING(40),
    summary: DataTypes.TEXT,
    deliverables: DataTypes.JSON,
  });
}
