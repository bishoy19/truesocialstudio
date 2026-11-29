import { campaigns as seedCampaigns } from "../helpers/catalog.seed.js";
import { getCampaignAccentClass } from "../helpers/work/work.schema.js";

const TONE_CLASSES = {
  orbit: "orbit",
  grid: "grid-art",
  ribbon: "ribbon",
};

/**
 * Original geometric CSS illustration for fictional campaign studies and hero section.
 * Uses static Tailwind CSS variable classes instead of inline style attributes.
 */
export default function ArtIllustration({
  item = seedCampaigns[0],
  hero = false,
  className = "",
}) {
  const toneClass = TONE_CLASSES[item?.tone] || "orbit";
  const accentClass = getCampaignAccentClass(item);

  return (
    <div
      className={[
        "art",
        toneClass,
        accentClass,
        hero ? "hero-art" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      aria-label={
        "Original abstract " +
        (item?.category || "studio").toLowerCase() +
        " illustration"
      }
      role="img"
    >
      <i />
      <i />
      <i />
      <span>{hero ? "SIGNAL / NOT NOISE" : item?.name}</span>
      <b>↗</b>
    </div>
  );
}
