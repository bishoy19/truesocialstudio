import { postJson } from "../apiClient.js";
import { campaigns, channels } from "../../helpers/catalog.seed.js";
import {
  MIX_STORAGE_KEY,
  parseStoredMix,
} from "../../helpers/mix/mix.schema.js";

/** Reads and validates persisted mix state from localStorage. */
export function readStoredMixState() {
  try {
    return parseStoredMix(
      localStorage.getItem(MIX_STORAGE_KEY),
      campaigns,
      channels,
    );
  } catch {
    return parseStoredMix(null, campaigns, channels);
  }
}

/** Persists mix state to localStorage. */
export function writeStoredMixState(state) {
  localStorage.setItem(MIX_STORAGE_KEY, JSON.stringify(state));
}

/** Submits a fictional mix snapshot to POST /api/snapshots. */
export function saveMixSnapshot(payload) {
  return postJson("/api/snapshots", payload, "Save unavailable");
}
