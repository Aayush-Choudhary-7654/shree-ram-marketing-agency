import { NextResponse } from "next/server";

/**
 * GET /api/health — setup check. Reports only whether each required
 * environment variable is present (never its value), so deployment
 * problems can be diagnosed without exposing secrets.
 */
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const present = (name: string) => Boolean(process.env[name]?.trim());
  return NextResponse.json(
    {
      ok: true,
      emailNotificationsConfigured:
        present("RESEND_API_KEY") &&
        present("ENQUIRY_NOTIFY_EMAIL") &&
        present("ENQUIRY_FROM_EMAIL"),
      // Domains only (never full addresses or keys) to spot typos.
      notifyEmailDomain:
        process.env.ENQUIRY_NOTIFY_EMAIL?.split("@")[1] ?? null,
      fromEmailDomain:
        process.env.ENQUIRY_FROM_EMAIL?.match(/@([\w.-]+)/)?.[1] ?? null,
      variables: {
        RESEND_API_KEY: present("RESEND_API_KEY"),
        ENQUIRY_NOTIFY_EMAIL: present("ENQUIRY_NOTIFY_EMAIL"),
        ENQUIRY_FROM_EMAIL: present("ENQUIRY_FROM_EMAIL"),
        WHATSAPP_ACCESS_TOKEN: present("WHATSAPP_ACCESS_TOKEN"),
        WHATSAPP_PHONE_NUMBER_ID: present("WHATSAPP_PHONE_NUMBER_ID"),
        WHATSAPP_NOTIFY_NUMBER: present("WHATSAPP_NOTIFY_NUMBER"),
      },
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
