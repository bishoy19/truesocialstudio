import { useCallback, useEffect, useState } from "react";
import { services as seedServices } from "../helpers/catalog.seed.js";
import {
  MAX_COMPARE_ITEMS,
  toggleCompare,
} from "../helpers/services/services.schema.js";
import {
  readStoredCompareIds,
  writeStoredCompareIds,
} from "../services/services/services.api.js";

const subscribers = new Set();
let cachedIds = null;

function getCurrentCompareIds() {
  if (cachedIds === null) {
    cachedIds = readStoredCompareIds(seedServices);
  }
  return cachedIds;
}

function commitCompareIds(nextIds) {
  cachedIds = nextIds;
  writeStoredCompareIds(nextIds);
  subscribers.forEach((notify) => notify(nextIds));
}

/**
 * Cross-feature hook managing the persisted service comparison shortlist (max 3).
 * Synchronizes state across header, home page, and services page.
 */
export function useServiceCompare() {
  const [compareIds, setCompareIds] = useState(getCurrentCompareIds);

  useEffect(() => {
    subscribers.add(setCompareIds);
    setCompareIds(getCurrentCompareIds());
    return () => {
      subscribers.delete(setCompareIds);
    };
  }, []);

  const toggleServiceCompare = useCallback((serviceId) => {
    const nextIds = toggleCompare(getCurrentCompareIds(), serviceId);
    commitCompareIds(nextIds);
  }, []);

  const removeServiceCompare = useCallback((serviceId) => {
    const nextIds = getCurrentCompareIds().filter((id) => id !== serviceId);
    commitCompareIds(nextIds);
  }, []);

  const clearServiceCompare = useCallback(() => {
    commitCompareIds([]);
  }, []);

  const isCompared = useCallback(
    (serviceId) => compareIds.includes(serviceId),
    [compareIds],
  );

  const isCompareFull = compareIds.length >= MAX_COMPARE_ITEMS;

  return {
    compareIds,
    compareCount: compareIds.length,
    maxCompareItems: MAX_COMPARE_ITEMS,
    isCompareFull,
    isCompared,
    toggleServiceCompare,
    removeServiceCompare,
    clearServiceCompare,
  };
}
