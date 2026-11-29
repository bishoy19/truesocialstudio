import { useHashRouter } from "./useHashRouter.js";
import { useCatalog } from "./useCatalog.js";
import { useServiceCompare } from "./useServiceCompare.js";

/** Orchestrates top-level routing, catalog loading, and shared shortlist count. */
export function useAppShell() {
  const { route, path, query } = useHashRouter();
  const { catalog, source } = useCatalog();
  const { compareCount } = useServiceCompare();

  return {
    route,
    path,
    query,
    catalog,
    source,
    compareCount,
  };
}
