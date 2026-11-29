import { notes as seedNotes } from "../../helpers/catalog.seed.js";

/** Provides field notes list for JournalListPage. */
export function useJournalListPage({ catalog }) {
  return {
    notes: catalog?.notes?.length ? catalog.notes : seedNotes,
  };
}
