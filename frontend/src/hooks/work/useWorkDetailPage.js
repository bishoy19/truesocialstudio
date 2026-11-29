import { campaigns as seedCampaigns } from "../../helpers/catalog.seed.js";
import { getCampaignBySlug } from "../../services/work/work.api.js";

/** Resolves a single fictional campaign study by slug for WorkDetailPage. */
export function useWorkDetailPage({ path, catalog }) {
  const slug = path.split("/")[2] || "";
  const pool = catalog?.campaigns?.length ? catalog.campaigns : seedCampaigns;
  const campaign = getCampaignBySlug(pool, slug) || getCampaignBySlug(seedCampaigns, slug);

  return { campaign };
}
