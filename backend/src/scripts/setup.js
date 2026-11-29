import { getDb } from "../models/index.js";
import {
  campaigns,
  services,
  channels,
  notes,
} from "../services/catalog/catalogSeed.js";

const db = getDb();

try {
  await db.sequelize.authenticate();
  if ((await db.sequelize.getQueryInterface().showAllTables()).length) {
    throw Error("Schema is not empty");
  }
  await db.sequelize.sync({ force: false, alter: false });
  await db.Campaign.bulkCreate(campaigns);
  await db.Service.bulkCreate(services);
  await db.Channel.bulkCreate(channels);
  await db.Note.bulkCreate(notes);
  console.log("Seeded 6 campaigns, 4 services, 6 channels, 3 notes");
} catch {
  console.error("Setup stopped. Empty schema and valid connection required.");
  process.exitCode = 1;
} finally {
  await db.sequelize.close();
}
