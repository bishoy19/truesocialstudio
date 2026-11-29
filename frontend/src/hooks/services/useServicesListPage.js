import { useServiceCompare } from "../useServiceCompare.js";

/** Manages service study list and browser-persisted shortlist comparison. */
export function useServicesListPage({ catalog, source }) {
  const {
    compareIds,
    maxCompareItems,
    isCompared,
    isCompareFull,
    toggleServiceCompare,
    removeServiceCompare,
    clearServiceCompare,
  } = useServiceCompare();

  const comparedServices = compareIds
    .map((id) => catalog.services.find((service) => service.id === id))
    .filter(Boolean);

  return {
    source,
    services: catalog.services,
    compareCount: compareIds.length,
    maxCompareItems,
    comparedServices,
    isCompared,
    isCompareFull,
    onToggleCompare: toggleServiceCompare,
    onRemoveCompare: removeServiceCompare,
    onClearCompare: clearServiceCompare,
  };
}
