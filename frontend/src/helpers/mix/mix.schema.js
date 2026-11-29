import { z } from "zod";
import { channels } from "../catalog.seed.js";

export const MIX_STORAGE_KEY = "tsstudio-mix-v1";
export const EXAMPLE_MIX = { 1: 25, 2: 25, 3: 20, 4: 15, 5: 10, 6: 5 };

/** Static Tailwind width classes for 5-point increments (zero inline styles). */
export const MIX_BAR_WIDTH_CLASSES = {
  0: "w-0",
  5: "w-[5%]",
  10: "w-[10%]",
  15: "w-[15%]",
  20: "w-[20%]",
  25: "w-[25%]",
  30: "w-[30%]",
  35: "w-[35%]",
  40: "w-[40%]",
  45: "w-[45%]",
  50: "w-[50%]",
  55: "w-[55%]",
  60: "w-[60%]",
  65: "w-[65%]",
  70: "w-[70%]",
  75: "w-[75%]",
  80: "w-[80%]",
  85: "w-[85%]",
  90: "w-[90%]",
  95: "w-[95%]",
  100: "w-full",
};

/** Strict client-side Zod schema mirroring server snapshot validation. */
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

/** Returns a zero-allocated point map keyed by channel ID. */
export const emptyMix = () =>
  Object.fromEntries(channels.map((channel) => [channel.id, 0]));

/** Summarizes total points, active channels, remaining delta, validity, and largest share. */
export function summarize(mix) {
  const values = Object.values(mix);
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

/** Parses and validates persisted mix state from localStorage JSON. */
export function parseStoredMix(rawJson, validCampaigns, validChannels) {
  try {
    const parsed = JSON.parse(rawJson || "null");
    if (
      parsed &&
      parsed.mix &&
      validCampaigns.some((c) => c.id === parsed.campaignId) &&
      validChannels.every(
        (c) =>
          Number.isInteger(parsed.mix[c.id]) &&
          parsed.mix[c.id] >= 0 &&
          parsed.mix[c.id] <= 100 &&
          parsed.mix[c.id] % 5 === 0,
      )
    ) {
      return parsed;
    }
  } catch {
    // Fall back to default empty mix when stored JSON is corrupt.
  }
  return { campaignId: 1, mix: emptyMix() };
}

/** Returns user-facing live feedback text for the current point allocation. */
export function getMixStatusMessage(summary) {
  if (summary.remaining > 0) {
    return `${summary.remaining} sample points unallocated`;
  }
  if (summary.remaining < 0) {
    return `${Math.abs(summary.remaining)} sample points over capacity`;
  }
  if (summary.active < 2) {
    return "Use at least two channels";
  }
  return "Balanced total. Not a performance prediction.";
}
