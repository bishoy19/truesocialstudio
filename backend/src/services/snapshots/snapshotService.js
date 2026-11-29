import { z } from "zod";
import { configured, getDb } from "../../models/index.js";

/** Strict Zod schema for validating fictional mix snapshots. */
export const snapshotSchema = z
  .object({
    alias: z
      .string()
      .trim()
      .min(2)
      .max(32)
      .regex(/^[a-zA-Z0-9 _-]+$/),
    campaignId: z.number().int().positive(),
    mix: z
      .array(
        z
          .object({
            channelId: z.number().int().positive(),
            points: z.number().int().min(0).max(100).multipleOf(5),
          })
          .strict(),
      )
      .length(6)
      .refine((items) => new Set(items.map((c) => c.channelId)).size === 6)
      .refine(
        (items) =>
          items.reduce((acc, c) => acc + c.points, 0) === 100 &&
          items.filter((c) => c.points > 0).length >= 2,
      ),
    consent: z.literal(true),
  })
  .strict();

/** Computes server-authoritative point totals and active channel count. */
export function summarizeMix(mixMap) {
  const values = Object.values(mixMap);
  const total = values.reduce((acc, value) => acc + value, 0);
  const active = values.filter((value) => value > 0).length;
  return {
    total,
    active,
    remaining: 100 - total,
    valid: total === 100 && active >= 2,
    largest: Math.max(0, ...values),
  };
}

export class DomainValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = "DomainValidationError";
  }
}

export class DatabaseUnavailableError extends Error {
  constructor(message) {
    super(message);
    this.name = "DatabaseUnavailableError";
  }
}

/** Validates foreign references via ORM and persists a new snapshot row. */
export async function createSnapshot(validData) {
  if (!configured()) {
    throw new DatabaseUnavailableError("Database not configured. Nothing saved.");
  }

  const db = getDb();
  const campaign = await db.Campaign.findByPk(validData.campaignId);
  if (!campaign) {
    throw new DomainValidationError("Unknown campaign");
  }

  const allChannels = await db.Channel.findAll({ raw: true });
  const hasUnknownChannel = validData.mix.some(
    (entry) => !allChannels.some((channel) => channel.id === entry.channelId),
  );
  if (hasUnknownChannel) {
    throw new DomainValidationError("Unknown channel");
  }

  const summary = summarizeMix(
    Object.fromEntries(validData.mix.map((entry) => [entry.channelId, entry.points])),
  );

  const row = await db.Snapshot.create({
    ...validData,
    total: summary.total,
    activeChannels: summary.active,
  });

  return {
    id: row.id,
    status: "fictional-snapshot-only",
    total: summary.total,
    active: summary.active,
  };
}
