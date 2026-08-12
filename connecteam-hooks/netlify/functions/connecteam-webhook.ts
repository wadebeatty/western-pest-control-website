import { getStore } from "@netlify/blobs";
import type { Config, Context } from "@netlify/functions";
import { timingSafeEqual } from "node:crypto";

const STORE_NAME = "connecteam-events";
const EVENTS_KEY = "events.jsonl";
const MAX_LINES = 500;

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

async function appendEvent(eventLine: string): Promise<void> {
  const store = getStore({ name: STORE_NAME, consistency: "strong" });
  const existing = (await store.get(EVENTS_KEY)) ?? "";
  const lines = existing
    .split("\n")
    .map((line) => line.trimEnd())
    .filter((line) => line.length > 0);
  lines.push(eventLine);
  const kept = lines.slice(-MAX_LINES);
  await store.set(EVENTS_KEY, kept.join("\n") + "\n");
}

export default async (req: Request, _context: Context) => {
  if (req.method !== "POST") {
    return json(405, { ok: false, error: "Method not allowed" });
  }

  const secret = Netlify.env.get("CONNECTEAM_WEBHOOK_SECRET");
  if (!secret) {
    console.error("CONNECTEAM_WEBHOOK_SECRET is not configured");
    return json(500, { ok: false, error: "Server misconfigured" });
  }

  const provided = req.headers.get("x-webhook-secret");
  if (!secretsMatch(provided, secret)) {
    return json(401, { ok: false, error: "Unauthorized" });
  }

  const raw = await req.text();
  let body: unknown = null;
  if (raw.length > 0) {
    try {
      body = JSON.parse(raw);
    } catch {
      body = { raw };
    }
  }

  const eventLine = JSON.stringify({
    receivedAt: new Date().toISOString(),
    source: "connecteam",
    body,
  });

  try {
    await appendEvent(eventLine);
  } catch (err) {
    console.error("Failed to append Connecteam event", err);
    return json(500, { ok: false, error: "Failed to store event" });
  }

  return json(200, { ok: true });
};

export const config: Config = {
  method: "POST",
};
