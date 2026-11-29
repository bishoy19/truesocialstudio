import { campaigns as seedCampaigns } from "../../helpers/catalog.seed.js";
import {
  ABOUT_PARAGRAPHS,
  PRIVACY_SECTIONS,
} from "../../helpers/studio/studio.schema.js";

/** Provides content and artwork metadata for AboutPage and PrivacyPage. */
export function useStudioPage() {
  return {
    aboutIllustration: seedCampaigns[1],
    aboutParagraphs: ABOUT_PARAGRAPHS,
    privacySections: PRIVACY_SECTIONS,
  };
}
