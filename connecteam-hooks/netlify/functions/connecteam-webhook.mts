import type { Config, Context } from "@netlify/functions";
import { json, secretsMatch } from "./_shared/auth";
import { appendEventLine } from "./_shared/events";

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
    await appendEventLine(eventLine);
  } catch (err) {
    console.error("Failed to append Connecteam event", err);
    return json(500, { ok: false, error: "Failed to store event" });
  }

  return json(200, { ok: true });
};

export const config: Config = {
  method: "POST",
};
