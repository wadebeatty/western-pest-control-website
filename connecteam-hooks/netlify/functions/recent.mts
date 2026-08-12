import type { Config, Context } from "@netlify/functions";
import { json, secretsMatch } from "./_shared/auth";
import { parseEventLine, readEventLines } from "./_shared/events";

const DEFAULT_LIMIT = 50;
const MAX_LIMIT = 200;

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
    const lines = await readEventLines();
    const newestFirst = lines.slice().reverse().slice(0, limit);
    const events = newestFirst.map(parseEventLine);
    return json(200, { count: events.length, events });
  } catch (err) {
    console.error("Failed to read Connecteam events", err);
    return json(500, { ok: false, error: "Failed to read events" });
  }
};

export const config: Config = {
  method: "GET",
};
