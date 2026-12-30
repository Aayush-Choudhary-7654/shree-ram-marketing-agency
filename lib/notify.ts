/**
 * Server-only enquiry notifications: email (Resend) and/or WhatsApp
 * (Meta WhatsApp Cloud API), configured purely through environment
 * variables — see .env.example. Never import this from client code:
 * it reads secret API keys.
 *
 * At least one channel must be configured in production, otherwise
 * /api/enquiry returns 503 instead of pretending the enquiry was sent.
 */

export type Enquiry = {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
};

export type NotifyResult = {
  configured: string[];
  delivered: string[];
  failed: string[];
};

function enquiryText(e: Enquiry): string {
  return [
    "New free consultation booking — Shree Ram Marketing Agency",
    "",
    `Name: ${e.name}`,
    `Email: ${e.email}`,
    `Phone: ${e.phone || "Not provided"}`,
    `Service: ${e.service}`,
    "",
    "Message:",
    e.message,
    "",
    `Received: ${new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })} IST`,
  ].join("\n");
}

async function sendEmail(e: Enquiry): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_NOTIFY_EMAIL;
  if (!apiKey || !to) return false;
  const from = process.env.ENQUIRY_FROM_EMAIL;
  if (!from) return false;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: to.split(",").map((s) => s.trim()).filter(Boolean),
      reply_to: e.email,
      subject: `New consultation booking: ${e.name} (${e.service})`,
      text: enquiryText(e),
    }),
  });
  if (!res.ok) {
    // Log Resend's error message server-side (contains no secrets).
    console.error(
      "[enquiry] Resend email failed",
      res.status,
      await res.text().catch(() => ""),
    );
    return false;
  }
  return true;
}

async function sendWhatsApp(e: Enquiry): Promise<boolean> {
  const token = process.env.WHATSAPP_ACCESS_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const to = (process.env.WHATSAPP_NOTIFY_NUMBER ?? "").replace(/[^\d]/g, "");
  if (!token || !phoneNumberId || !to) return false;

  // Outside Meta's 24-hour customer-service window, WhatsApp requires an
  // approved template message. Set WHATSAPP_TEMPLATE_NAME to your approved
  // template (it receives the enquiry text as its single body parameter);
  // without it we send a plain text message, which works inside the window.
  const template = process.env.WHATSAPP_TEMPLATE_NAME;
  const payload = template
    ? {
        messaging_product: "whatsapp",
        to,
        type: "template",
        template: {
          name: template,
          language: { code: process.env.WHATSAPP_TEMPLATE_LANG ?? "en" },
          components: [
            {
              type: "body",
              parameters: [{ type: "text", text: enquiryText(e) }],
            },
          ],
        },
      }
    : {
        messaging_product: "whatsapp",
        to,
        type: "text",
        text: { body: enquiryText(e) },
      };

  const res = await fetch(
    `https://graph.facebook.com/v21.0/${phoneNumberId}/messages`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    },
  );
  if (!res.ok) {
    console.error("[enquiry] WhatsApp send failed", res.status);
    return false;
  }
  return true;
}

export async function notifyEnquiry(e: Enquiry): Promise<NotifyResult> {
  const channels: Array<[string, () => Promise<boolean>, boolean]> = [
    [
      "email",
      () => sendEmail(e),
      Boolean(
        process.env.RESEND_API_KEY &&
          process.env.ENQUIRY_NOTIFY_EMAIL &&
          process.env.ENQUIRY_FROM_EMAIL,
      ),
    ],
    [
      "whatsapp",
      () => sendWhatsApp(e),
      Boolean(
        process.env.WHATSAPP_ACCESS_TOKEN &&
          process.env.WHATSAPP_PHONE_NUMBER_ID &&
          process.env.WHATSAPP_NOTIFY_NUMBER,
      ),
    ],
  ];
  const result: NotifyResult = { configured: [], delivered: [], failed: [] };
  for (const [name, send, isConfigured] of channels) {
    if (!isConfigured) continue;
    result.configured.push(name);
    try {
      if (await send()) result.delivered.push(name);
      else result.failed.push(name);
    } catch {
      result.failed.push(name);
    }
  }
  return result;
}
