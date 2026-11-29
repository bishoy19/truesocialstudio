export const COMPARE_STORAGE_KEY = "tsstudio-compare-v1";
export const COMPARE_CHANGE_EVENT = "tsstudio:compare-change";
export const MAX_COMPARE_ITEMS = 3;
export const SERVICE_ICONS = ["⌁", "▦", "◎", "↗"];

/** Toggles a service ID in the shortlist up to MAX_COMPARE_ITEMS. */
export function toggleCompare(ids, id) {
  if (ids.includes(id)) {
    return ids.filter((itemId) => itemId !== id);
  }
  return ids.length < MAX_COMPARE_ITEMS ? [...ids, id] : ids;
}

/** Filters stored shortlist IDs against valid service records and caps at 3. */
export function sanitizeCompareIds(rawIds, validServices) {
  if (!Array.isArray(rawIds)) {
    return [];
  }
  return rawIds
    .filter((id) => validServices.some((service) => service.id === id))
    .slice(0, MAX_COMPARE_ITEMS);
}

/** Resolves a service icon glyph by 1-based service ID. */
export function getServiceIcon(serviceId) {
  return SERVICE_ICONS[serviceId - 1] || "◎";
}
