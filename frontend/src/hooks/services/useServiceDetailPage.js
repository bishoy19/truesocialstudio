import { services as seedServices } from "../../helpers/catalog.seed.js";
import { getServiceById } from "../../services/services/services.api.js";

/** Resolves a single service study by numeric route ID. */
export function useServiceDetailPage({ path, catalog }) {
  const id = Number(path.split("/")[2]);
  const pool = catalog?.services?.length ? catalog.services : seedServices;
  const service = getServiceById(pool, id) || getServiceById(seedServices, id);

  return { service };
}
