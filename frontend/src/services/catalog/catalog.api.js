import { getJson } from "../apiClient.js";

/** Fetches the public catalog (campaigns, services, channels, notes) from backend API. */
export function fetchCatalog() {
  return getJson("/api/catalog");
}
