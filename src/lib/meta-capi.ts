import "server-only";
import { createHash } from "node:crypto";

const sha256 = (v: string) => createHash("sha256").update(v.trim().toLowerCase()).digest("hex");

/**
 * Meta Conversions API — server-side twin of the browser Pixel event.
 * The same `eventId` is sent by the Pixel on /thank-you so Meta de-duplicates the pair.
 * Needs NEXT_PUBLIC_META_PIXEL_ID + META_CAPI_TOKEN. Silently skipped when not configured.
 */
export async function sendMetaEvent(input: {
  eventName: "Lead" | "Contact" | "Schedule";
  eventId: string;
  sourceUrl: string;
  email?: string;
  ip?: string | null;
  userAgent?: string | null;
  fbp?: string;
  fbc?: string;
}) {
  const pixel = process.env.NEXT_PUBLIC_META_PIXEL_ID;
  const token = process.env.META_CAPI_TOKEN;
  if (!pixel || !token) return;
  const version = process.env.META_GRAPH_VERSION || "v23.0";

  const body = {
    data: [
      {
        event_name: input.eventName,
        event_time: Math.floor(Date.now() / 1000),
        event_id: input.eventId,
        action_source: "website",
        event_source_url: input.sourceUrl,
        user_data: {
          ...(input.email ? { em: [sha256(input.email)] } : {}),
          ...(input.ip ? { client_ip_address: input.ip } : {}),
          ...(input.userAgent ? { client_user_agent: input.userAgent } : {}),
          ...(input.fbp ? { fbp: input.fbp } : {}),
          ...(input.fbc ? { fbc: input.fbc } : {}),
        },
      },
    ],
    ...(process.env.META_TEST_EVENT_CODE ? { test_event_code: process.env.META_TEST_EVENT_CODE } : {}),
  };

  try {
    const res = await fetch(`https://graph.facebook.com/${version}/${pixel}/events?access_token=${token}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) console.error("[capi] Meta responded", res.status, await res.text());
  } catch (err) {
    console.error("[capi] failed", err);
  }
}
