import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { notifyEnquiry } from "@/lib/notify";

/**
 * POST /api/enquiry — consultation enquiry endpoint.
 *
 * Security measures (see SECURITY.md):
 *  - Same-origin check (rejects cross-site form posts / CSRF-style abuse)
 *  - Payload size limit before parsing
 *  - Strict server-side schema validation with zod (unknown keys stripped,
 *    every field length-capped, email format checked)
 *  - Honeypot field: bots that fill it get a fake success, nothing is stored
 *  - Per-IP rate limiting (in-memory; use a shared store in production)
 *  - Generic error messages — no stack traces or internals leaked
 *  - No user input is ever rendered as HTML (no dangerouslySetInnerHTML)
 *
 * Notifications: email via Resend and/or WhatsApp via Meta's WhatsApp
 * Cloud API, configured in .env.local / your host's env settings
 * (see .env.example and lib/notify.ts). Never put API keys in
 * client-side code.
 */

// Keep this route dynamic and on the Node runtime (rate-limit Map lives here).
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 10_000; // 10 KB is plenty for this form
const RATE_LIMIT_MAX = 5; // requests…
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // …per 10 minutes per IP

const enquirySchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().toLowerCase().email().max(120),
  phone: z
    .string()
    .trim()
    .max(20)
    .regex(/^[+()\-.\s\d]*$/, "Invalid phone number")
    .optional()
    .default(""),
  service: z
    .enum([
      "Social Media Management",
      "Digital Marketing",
      "Branding & Identity",
      "Content Creation",
      "Video Editing & Reels",
      "Advertising Campaigns",
      "Not sure yet",
    ])
    .default("Not sure yet"),
  message: z.string().trim().min(10).max(2000),
  // Honeypot — must stay empty for real humans.
  company_website: z.string().max(200).optional().default(""),
});

/**
 * Simple in-memory rate limiter.
 * NOTE: on serverless/multi-instance hosting each instance has its own Map,
 * so limits are approximate. For production, swap this for a shared store
 * such as Upstash Redis / Vercel KV (env vars sketched in .env.example).
 */
const hits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS,
  );
  recent.push(now);
  hits.set(ip, recent);
  // Opportunistic cleanup so the Map cannot grow unbounded.
  if (hits.size > 10_000) {
    for (const [key, times] of hits) {
      if (times.every((t) => now - t >= RATE_LIMIT_WINDOW_MS)) hits.delete(key);
    }
  }
  return recent.length > RATE_LIMIT_MAX;
}

function clientIp(request: NextRequest): string {
  // Behind a trusted proxy (Vercel etc.) the first x-forwarded-for entry is
  // the client. If you self-host without a proxy, this header can be spoofed —
  // configure your proxy to overwrite it. See SECURITY.md.
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip") ?? "unknown";
}

function json(body: unknown, status = 200) {
  return NextResponse.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

export async function POST(request: NextRequest) {
  try {
    // 1) Same-origin check: browsers send Origin on POST; reject mismatches.
    const origin = request.headers.get("origin");
    const host = request.headers.get("host");
    if (origin && host) {
      let originHost: string;
      try {
        originHost = new URL(origin).host;
      } catch {
        return json({ error: "Invalid request." }, 400);
      }
      if (originHost !== host) {
        return json({ error: "Invalid request." }, 403);
      }
    }

    // 2) Content type must be JSON.
    const contentType = request.headers.get("content-type") ?? "";
    if (!contentType.includes("application/json")) {
      return json({ error: "Invalid request." }, 415);
    }

    // 3) Rate limit before doing any real work.
    if (isRateLimited(clientIp(request))) {
      return json(
        { error: "Too many enquiries from this connection. Please try again later." },
        429,
      );
    }

    // 4) Payload size limit (declared length, then actual length).
    const declared = Number(request.headers.get("content-length") ?? 0);
    if (declared > MAX_BODY_BYTES) {
      return json({ error: "Request too large." }, 413);
    }
    const raw = await request.text();
    if (raw.length > MAX_BODY_BYTES) {
      return json({ error: "Request too large." }, 413);
    }

    // 5) Parse + validate strictly on the server.
    let parsed: unknown;
    try {
      parsed = JSON.parse(raw);
    } catch {
      return json({ error: "Invalid request." }, 400);
    }
    const result = enquirySchema.safeParse(parsed);
    if (!result.success) {
      return json(
        { error: "Please check the form and try again." },
        422,
      );
    }
    const enquiry = result.data;

    // 6) Honeypot: silently pretend success so bots learn nothing.
    if (enquiry.company_website) {
      return json({ ok: true });
    }

    // 7) Notify the agency by email and/or WhatsApp (lib/notify.ts).
    const notify = await notifyEnquiry(enquiry);
    console.info("[enquiry] consultation request", {
      service: enquiry.service,
      configured: notify.configured,
      delivered: notify.delivered,
      failed: notify.failed,
      receivedAt: new Date().toISOString(),
    });

    if (notify.configured.length === 0) {
      // Nothing is wired up yet. In development, accept + log so the form
      // can be tested; in production, fail loudly instead of silently
      // dropping a real customer's enquiry.
      if (process.env.NODE_ENV === "production") {
        return json(
          {
            error:
              "Online booking is not set up yet. Please contact us directly.",
          },
          503,
        );
      }
      console.warn(
        "[enquiry] DEV ONLY: no notification channel configured — " +
          "copy .env.example to .env.local and add your email/WhatsApp keys.",
      );
      return json({ ok: true, dev: true });
    }
    if (notify.delivered.length === 0) {
      return json(
        { error: "We could not send your enquiry. Please try again." },
        502,
      );
    }
    return json({ ok: true });
  } catch {
    // Generic failure — never leak internals to the client.
    return json({ error: "Something went wrong. Please try again." }, 500);
  }
}

/** Only POST is supported; everything else gets a clean 405. */
export async function GET() {
  return json({ error: "Method not allowed." }, 405);
}
