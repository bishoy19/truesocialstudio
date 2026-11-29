import { Sequelize } from "sequelize";
import { defineCampaign } from "./Campaign.js";
import { defineService } from "./Service.js";
import { defineChannel } from "./Channel.js";
import { defineNote } from "./Note.js";
import { defineSnapshot } from "./Snapshot.js";

let db;

/** Returns whether required database environment variables are set. */
export const configured = () =>
  Boolean(
    process.env.DB_HOST &&
    process.env.DB_NAME &&
    process.env.DB_USER &&
    process.env.DB_PASSWORD,
  );

/** Lazily initializes and returns the Sequelize connection and model registry. */
export function getDb() {
  if (!configured()) {
    throw Error("Not configured");
  }
  if (db) {
    return db;
  }

  const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT || 4000),
      dialect: "mysql",
      logging: false,
      pool: { max: 3, min: 0, idle: 10000 },
      dialectOptions: {
        ssl:
          process.env.DB_SSL === "true"
            ? { minVersion: "TLSv1.2", rejectUnauthorized: true }
            : undefined,
      },
    },
  );

  const Campaign = defineCampaign(sequelize);
  const Service = defineService(sequelize);
  const Channel = defineChannel(sequelize);
  const Note = defineNote(sequelize);
  const Snapshot = defineSnapshot(sequelize);

  Campaign.hasMany(Snapshot, { foreignKey: "campaignId" });
  Snapshot.belongsTo(Campaign, { foreignKey: "campaignId" });

  db = { sequelize, Campaign, Service, Channel, Note, Snapshot };
  return db;
}
