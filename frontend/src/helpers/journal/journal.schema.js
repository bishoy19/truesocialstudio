/** Finds a single field note by URL slug. */
export function findNoteBySlug(list, slug) {
  return list.find((note) => note.slug === slug) || null;
}
