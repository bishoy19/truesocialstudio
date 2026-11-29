import { campaigns as seedCampaigns } from "../../helpers/catalog.seed.js";
import { HOME_FAQ_ITEMS, PRACTICE_STEPS } from "../../helpers/home/home.schema.js";
import { useServiceCompare } from "../useServiceCompare.js";

/** Prepares featured campaigns, services, notes, and practice loop items for HomePage. */
export function useHomePage({ catalog }) {
  const { isCompared, isCompareFull, toggleServiceCompare } = useServiceCompare();

  return {
    featuredCampaigns: catalog.campaigns.slice(0, 3),
    plannerFeatureCampaign: seedCampaigns[3],
    services: catalog.services,
    notes: catalog.notes,
    practiceSteps: PRACTICE_STEPS,
    faqItems: HOME_FAQ_ITEMS,
    isCompared,
    isCompareFull,
    onToggleCompare: toggleServiceCompare,
  };
}
