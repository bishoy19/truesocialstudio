export const WORK_CATEGORIES = ["All", "Identity", "Community", "Editorial"];

/** Maps campaign colors to static Tailwind CSS variable classes (zero inline styles). */
export const CAMPAIGN_ACCENT_CLASSES = {
  "#c0f25a": "[--accent:#c0f25a]",
  "#d9b6f6": "[--accent:#d9b6f6]",
  "#f2bb91": "[--accent:#f2bb91]",
  "#adcbf3": "[--accent:#adcbf3]",
  "#f1dd8b": "[--accent:#f1dd8b]",
  "#f2b6bf": "[--accent:#f2b6bf]",
};

export function getCampaignAccentClass(item) {
  return CAMPAIGN_ACCENT_CLASSES[item?.color] || "[--accent:#c4f468]";
}

/** Filters fictional campaign studies by search term and category. */
export function filterCampaigns(list, q = "", category = "All") {
  const normalizedQuery = q.trim().toLowerCase();
  return list.filter(
    (item) =>
      (category === "All" || item.category === category) &&
      (item.name + " " + item.subtitle).toLowerCase().includes(normalizedQuery),
  );
}

/** Finds a single campaign by URL slug. */
export function findCampaignBySlug(list, slug) {
  return list.find((item) => item.slug === slug) || null;
}
