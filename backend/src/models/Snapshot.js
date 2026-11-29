import { DataTypes } from "sequelize";

/** Pure Sequelize schema definition for fictional mix snapshots. */
export function defineSnapshot(sequelize) {
  return sequelize.define("Snapshot", {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    alias: DataTypes.STRING(32),
    campaignId: DataTypes.INTEGER,
    mix: DataTypes.JSON,
    total: DataTypes.INTEGER,
    activeChannels: DataTypes.INTEGER,
    consent: DataTypes.BOOLEAN,
  });
}
