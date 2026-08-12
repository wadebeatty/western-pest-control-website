import { getStore } from "@netlify/blobs";
import type { Config, Context } from "@netlify/functions";
import { timingSafeEqual } from "node:crypto";

const STORE_NAME = "connecteam-events";
const EVENTS_KEY = "events.jsonl";
const DEFAULT_LIMIT = 50;
const MAX_LIMIT = 200;

function json(status: number, body: unknown): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

function secretsMatch(provided: string | null, expected: string | undefined): boolean {
  if (!provided || !expected) return false;
  const a = Buffer.from(provided);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

function parseLimit(raw: string | null): number {
  if (!raw) return DEFAULT_LIMIT;
  const n = Number.parseInt(raw, 10);
  if (!Number.isFinite(n) || n < 1) return DEFAULT_LIMIT;
  return Math.min(n, MAX_LIMIT);
}

export default async (req: Request, _context: Context) => {
  if (req.method !== "GET") {
    return json(405, { ok: false, error: "Method not allowed" });
  }

  const expected = Netlify.env.get("CONNECTEAM_HOOKS_READ_TOKEN");
  if (!expected) {
    console.error("CONNECTEAM_HOOKS_READ_TOKEN is not configured");
    return json(500, { ok: false, error: "Server misconfigured" });
  }

  const url = new URL(req.url);
  const token = url.searchParams.get("token") ?? req.headers.get("x-read-token");
  if (!secretsMatch(token, expected)) {
    return json(401, { ok: false, error: "Unauthorized" });
  }

  const limit = parseLimit(url.searchParams.get("limit"));

  try {
    const store = getStore({ name: STORE_NAME, consistency: "strong" });
    const existing = (await store.get(EVENTS_KEY)) ?? "";
    const lines = existing
      .split("\n")
      .map((line) => line.trimEnd())
      .filter((line) => line.length > 0);

    const newestFirst = lines.slice().reverse().slice(0, limit);
    const events = newestFirst.map((line) => {
      try {
        return JSON.parse(line);
      } catch {
        return { raw: line };
      }
    });

    return json(200, { count: events.length, events });
  } catch (err) {
    console.error("Failed to read Connecteam events", err);
    return json(500, { ok: false, error: "Failed to read events" });
  }
};

export const config: Config = {
  method: "GET",
};
