/**
 * Creates an in-memory sliding-window rate limiter keyed by normalized client IP.
 */
export function createRateLimiter({
  windowMs = 60000,
  max = 12,
  maxKeys = 1000,
} = {}) {
  const attempts = new Map();

  return function consumeAttempt(rawIp) {
    const key = rawIp || "local";
    const now = Date.now();
    const recent = (attempts.get(key) || []).filter((t) => now - t < windowMs);

    if (recent.length >= max) {
      return false;
    }

    if (attempts.size > maxKeys) {
      attempts.clear();
    }

    attempts.set(key, [...recent, now]);
    return true;
  };
}
