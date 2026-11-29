import { filterCampaigns, findCampaignBySlug } from "../../helpers/work/work.schema.js";

/** Queries campaigns from the loaded catalog using search and category filters. */
export function queryCampaigns(catalogCampaigns, searchQuery, category) {
  return filterCampaigns(catalogCampaigns, searchQuery, category);
}

/** Resolves a campaign study by slug. */
export function getCampaignBySlug(catalogCampaigns, slug) {
  return findCampaignBySlug(catalogCampaigns, slug);
}
