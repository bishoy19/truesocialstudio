import { runDedupedWrite } from "./requestDedup.js";

/** Performs a GET request and returns parsed JSON or throws on HTTP error. */
export async function getJson(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Request failed (${response.status})`);
  }
  return response.json();
}

/**
 * Performs a deduplicated POST JSON request and parses the JSON response.
 * Throws an Error carrying the server error message when !response.ok.
 */
export function postJson(url, payload, fallbackError = "Request failed") {
  const serializedBody = JSON.stringify(payload);

  return runDedupedWrite("POST", url, serializedBody, async () => {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: serializedBody,
    });
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error || fallbackError);
    }
    return data;
  });
}
