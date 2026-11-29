/** Handles unmatched /api routes with JSON 404. */
export function apiNotFoundHandler(req, res) {
  return res.status(404).json({ error: "Not found" });
}

/** Handles Express body parser errors (413 payload too large / 400 malformed JSON). */
export function jsonErrorHandler(err, req, res, next) {
  if (res.headersSent) {
    return next(err);
  }
  return res
    .status(err.type === "entity.too.large" ? 413 : 400)
    .json({
      error: err.type === "entity.too.large" ? "Too large" : "Invalid request",
    });
}
