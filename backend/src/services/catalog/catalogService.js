import { configured, getDb } from "../../models/index.js";
import { campaigns, services, channels, notes } from "./catalogSeed.js";

/**
 * Loads catalog data from MySQL via Sequelize ORM when configured,
 * or returns static preview data when unconfigured.
 */
export async function getCatalog() {
  if (!configured()) {
    return {
      source: "static-preview",
      campaigns,
      services,
      channels,
      notes,
    };
  }

  const db = getDb();
  const readOrdered = (Model) =>
    Model.findAll({ raw: true, order: [["id", "ASC"]] });

  const [dbCampaigns, dbServices, dbChannels, dbNotes] = await Promise.all([
    readOrdered(db.Campaign),
    readOrdered(db.Service),
    readOrdered(db.Channel),
    readOrdered(db.Note),
  ]);

  return {
    source: "database",
    campaigns: dbCampaigns,
    services: dbServices,
    channels: dbChannels,
    notes: dbNotes,
  };
}
