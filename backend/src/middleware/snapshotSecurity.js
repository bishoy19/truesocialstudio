import { createRateLimiter } from "../utils/rateLimiter.js";

const consumeSnapshotAttempt = createRateLimiter({
  windowMs: 60000,
  max: 12,
  maxKeys: 1000,
});

/** Builds the set of allowed request origins for snapshot creation. */
function buildAllowedOrigins(port) {
  const envOrigins = String(process.env.APP_ORIGIN || "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);

  const origins = new Set([
    ...envOrigins,
    `http://127.0.0.1:${port}`,
    `http://localhost:${port}`,
  ]);

  if (process.env.NODE_ENV !== "production") {
    origins.add("http://localhost:5173");
    origins.add("http://127.0.0.1:5173");
  }

  return origins;
}

/** Enforces same-origin (plus Vite dev origins in non-production) and strict JSON Content-Type. */
export function verifySnapshotOriginAndType(port) {
  return function snapshotOriginAndTypeGuard(req, res, next) {
    const allowedOrigins = buildAllowedOrigins(port);
    if (!req.headers.origin || !allowedOrigins.has(req.headers.origin)) {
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
