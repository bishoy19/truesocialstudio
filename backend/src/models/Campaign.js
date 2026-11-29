import { DataTypes } from "sequelize";

/** Pure Sequelize schema definition for fictional campaign studies. */
export function defineCampaign(sequelize) {
  return sequelize.define("Campaign", {
    id: { type: DataTypes.INTEGER, primaryKey: true },
    slug: { type: DataTypes.STRING(80), unique: true },
    name: DataTypes.STRING(100),
    category: DataTypes.STRING(40),
    tone: DataTypes.STRING(30),
    color: DataTypes.STRING(7),
    subtitle: DataTypes.STRING(200),
    summary: DataTypes.TEXT,
    tags: DataTypes.JSON,
  });
}
