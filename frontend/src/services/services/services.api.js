import {
  COMPARE_STORAGE_KEY,
  sanitizeCompareIds,
} from "../../helpers/services/services.schema.js";

/** Reads persisted service shortlist IDs from localStorage safely. */
export function readStoredCompareIds(validServices) {
  try {
    const raw = localStorage.getItem(COMPARE_STORAGE_KEY) || "[]";
    return sanitizeCompareIds(JSON.parse(raw), validServices);
  } catch {
    return [];
  }
}

/** Persists service shortlist IDs to localStorage. */
export function writeStoredCompareIds(ids) {
  localStorage.setItem(COMPARE_STORAGE_KEY, JSON.stringify(ids));
}

/** Finds a service study by numeric ID. */
export function getServiceById(validServices, id) {
  return validServices.find((service) => service.id === id) || null;
}
