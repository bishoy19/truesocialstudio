import { notes as seedNotes } from "../../helpers/catalog.seed.js";
import { findNoteBySlug } from "../../helpers/journal/journal.schema.js";

/** Resolves a single field note by URL slug. */
export function useJournalDetailPage({ path, catalog }) {
  const slug = path.split("/")[2] || "";
  const pool = catalog?.notes?.length ? catalog.notes : seedNotes;
  const note = findNoteBySlug(pool, slug) || findNoteBySlug(seedNotes, slug);

  return { note };
}
