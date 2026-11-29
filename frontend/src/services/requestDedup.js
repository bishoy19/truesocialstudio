const inflightWrites = new Map();

const WRITE_METHODS = new Set(["POST", "PUT", "PATCH", "DELETE"]);

function buildRequestKey(method, url, serializedBody) {
  return `${method.toUpperCase()}::${url}::${serializedBody || ""}`;
}

/**
 * Deduplicates identical in-flight write requests (method + url + body).
 * The key is removed as soon as the response settles, so subsequent
 * retries or toggles always execute normally.
 */
export function runDedupedWrite(method, url, serializedBody, requestFn) {
  const upperMethod = method.toUpperCase();
  if (!WRITE_METHODS.has(upperMethod)) {
    return requestFn();
  }

  const key = buildRequestKey(upperMethod, url, serializedBody);
  const existing = inflightWrites.get(key);
  if (existing) {
    return existing;
  }

  const promise = Promise.resolve()
    .then(requestFn)
    .finally(() => {
      inflightWrites.delete(key);
    });

  inflightWrites.set(key, promise);
  return promise;
}
