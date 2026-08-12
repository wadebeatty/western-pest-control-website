/**
 * Shared Blobs helpers for Connecteam event storage.
 *
 * Uses dynamic import("@netlify/blobs") so the function runtime loads the ESM
 * build and avoids ERR_REQUIRE_ESM from CJS main.cjs → runtime-utils mismatches.
 */

const STORE_NAME = "connecteam-events";
const EVENTS_KEY = "events.jsonl";
export const MAX_EVENT_LINES = 500;

export async function getEventsStore() {
  const { getStore } = await import("@netlify/blobs");
  return getStore({ name: STORE_NAME, consistency: "strong" as const });
}

function splitLines(existing: string): string[] {
  return existing
    .split("\n")
    .map((line) => line.trimEnd())
    .filter((line) => line.length > 0);
}

export async function readEventLines(): Promise<string[]> {
  const store = await getEventsStore();
  const existing = (await store.get(EVENTS_KEY)) ?? "";
  return splitLines(existing);
}

export async function appendEventLine(eventLine: string): Promise<void> {
  const store = await getEventsStore();
  const existing = (await store.get(EVENTS_KEY)) ?? "";
  const lines = splitLines(existing);
  lines.push(eventLine);
  const kept = lines.slice(-MAX_EVENT_LINES);
  await store.set(EVENTS_KEY, kept.join("\n") + "\n");
}

export function parseEventLine(line: string): unknown {
  try {
    return JSON.parse(line);
  } catch {
    return { raw: line };
  }
}
