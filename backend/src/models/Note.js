import { DataTypes } from "sequelize";

/** Pure Sequelize schema definition for field notes. */
export function defineNote(sequelize) {
  return sequelize.define("Note", {
    id: { type: DataTypes.INTEGER, primaryKey: true },
    slug: DataTypes.STRING(80),
    title: DataTypes.STRING(100),
    category: DataTypes.STRING(40),
    intro: DataTypes.STRING(200),
    body: DataTypes.JSON,
  });
}
