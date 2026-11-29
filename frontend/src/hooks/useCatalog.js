import { useEffect, useState } from "react";
import {
  campaigns,
  services,
  channels,
  notes,
} from "../helpers/catalog.seed.js";
import { fetchCatalog } from "../services/catalog/catalog.api.js";

/**
 * Loads the studio catalog from /api/catalog with static fallback.
 */
export function useCatalog() {
  const [catalog, setCatalog] = useState({
    campaigns,
    services,
    channels,
    notes,
  });
  const [source, setSource] = useState("loading");

  useEffect(() => {
    let active = true;

    fetchCatalog()
      .then((data) => {
        if (!active) return;
        setCatalog(data);
        setSource(
          data.source === "database" ? "SQL connected" : "static preview",
        );
      })
      .catch(() => {
        if (!active) return;
        setSource("offline seed fallback");
      });

    return () => {
      active = false;
    };
  }, []);

  return { catalog, source };
}
