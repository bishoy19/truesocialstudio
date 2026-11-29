import { createRateLimiter } from "../utils/rateLimiter.js";

const consumeSnapshotAttempt = createRateLimiter({
  windowMs: 60000,
  max: 12,
  maxKeys: 1000,
});

/** Enforces same-origin and strict JSON Content-Type for snapshot creation. */
export function verifySnapshotOriginAndType(port) {
  return function snapshotOriginAndTypeGuard(req, res, next) {
    const expectedOrigin = process.env.APP_ORIGIN || "http://127.0.0.1:" + port;
    if (req.headers.origin !== expectedOrigin) {
      return res.status(403).json({ error: "Origin rejected" });
    }
    if (!req.is("application/json")) {
      return res.status(415).json({ error: "JSON required" });
    }
    return next();
  };
}

/** Enforces the per-IP rate limit after request schema validation succeeds. */
export function enforceSnapshotRateLimit(req, res, next) {
  if (!consumeSnapshotAttempt(req.ip)) {
    return res.status(429).json({ error: "Please wait a minute" });
  }
  return next();
}
