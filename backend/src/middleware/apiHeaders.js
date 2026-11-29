/** Prevents caching on all API responses. */
export function apiNoStoreHeaders(req, res, next) {
  res.set("Cache-Control", "no-store");
  next();
}
