import { useCallback, useState } from "react";
import { WORK_CATEGORIES } from "../../helpers/work/work.schema.js";
import { queryCampaigns } from "../../services/work/work.api.js";
import { useCardFilter } from "../useCardFilter.js";

/** Manages search input, category selection, and filtered campaign list for WorkListPage. */
export function useWorkListPage({ catalog, source }) {
  const [searchQuery, setSearchQuery] = useState("");
  const categoryFilter = useCardFilter(null);

  const activeCategory = categoryFilter.selected ?? "All";
  const shownCampaigns = queryCampaigns(
    catalog.campaigns,
    searchQuery,
    activeCategory,
  );

  const selectCategory = useCallback(
    (category) => {
      if (category === "All") {
        categoryFilter.clear();
      } else {
        categoryFilter.select(category);
      }
    },
    [categoryFilter],
  );

  const resetFilters = useCallback(() => {
    setSearchQuery("");
    categoryFilter.clear();
  }, [categoryFilter]);

  return {
    source,
    categories: WORK_CATEGORIES,
    searchQuery,
    setSearchQuery,
    activeCategory,
    selectCategory,
    resetFilters,
    shownCampaigns,
  };
}
