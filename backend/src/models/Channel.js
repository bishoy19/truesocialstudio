import { DataTypes } from "sequelize";

/** Pure Sequelize schema definition for sample content channels. */
export function defineChannel(sequelize) {
  return sequelize.define("Channel", {
    id: { type: DataTypes.INTEGER, primaryKey: true },
    name: DataTypes.STRING(100),
    hint: DataTypes.STRING(200),
  });
}
