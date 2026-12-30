# Shree Ram Marketing Agency — Website

Concept 2 **"Bold Creative"** built as a real **Next.js (App Router, TypeScript) + Tailwind CSS v4** project with custom components and a hardened enquiry API.

Charcoal black + vibrant orange + off-white, huge poster typography (Anton + Archivo, self-hosted via `next/font`), hard shadows and a marquee strip. Fully responsive, accessible focus states, reduced-motion support.

## Quick start

Requirements: Node.js 20.9+ (Node 24 recommended) and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000

Production build:

```bash
npm run build
npm run start
```

Type-check without building:

```bash
npm run typecheck
```

## Where to edit content

**Almost everything lives in one file: [`lib/data.ts`](lib/data.ts).**

Search the project for `EDIT ME` to find every placeholder:

- Agency email, phone, location and social links (`site` in `lib/data.ts`)
- Portfolio projects — currently clearly labelled placeholders; replace with real work, and swap the artwork in `public/images/`
- Testimonials — placeholders; replace with real client quotes (with permission)
- Blog posts — sample articles in `lib/data.ts`; edit or add your own
- Domain for SEO/Open Graph — `metadataBase` in `app/layout.tsx`
- Enquiry notifications — copy `.env.example` to `.env.local` and add your keys: email via Resend (`RESEND_API_KEY`, `ENQUIRY_NOTIFY_EMAIL`) and/or WhatsApp via Meta Cloud API (`WHATSAPP_ACCESS_TOKEN`, `WHATSAPP_PHONE_NUMBER_ID`, `WHATSAPP_NOTIFY_NUMBER`). At least one channel is required in production; without one the form returns an error instead of silently dropping bookings. See `lib/notify.ts`.

## Project structure

```
app/
  layout.tsx          Root layout, fonts (Anton + Archivo), SEO metadata
  page.tsx            Homepage — composes all sections
  globals.css         Tailwind v4 theme tokens + custom utilities
  api/enquiry/route.ts  Secure enquiry endpoint (validation, rate limit, honeypot)
components/
  Navbar.tsx          Sticky nav + mobile menu (Home, Services, Our Work, Blog, Contact + CTA)
  Hero.tsx            Poster hero with both CTAs
  Marquee.tsx         Scrolling services strip
  Services.tsx        Six service cards
  Work.tsx            Filterable portfolio + project viewer modal
  WhyChooseUs.tsx     Five reasons list
  Process.tsx         Discover → Strategize → Create → Grow
  Testimonials.tsx    Testimonial cards (placeholder content)
  Blog.tsx            Article cards + in-page reader
  FinalCTA.tsx        "Ready to make your brand stand out?" + contact details
  EnquiryForm.tsx     Consultation form (posts to /api/enquiry)
  Footer.tsx          Quick links, services, contact, socials
  SectionHeading.tsx  Shared section heading
  Reveal.tsx          Subtle scroll-reveal wrapper
lib/
  data.ts             ALL editable content (EDIT ME)
public/images/        Local SVG artwork (no external image hosts)
next.config.ts        Security headers (CSP, HSTS, frame protection, …)
SECURITY.md           Security measures + production checklist — read before launch
.env.example          Environment variable template (never commit real secrets)
```

## Deployment

**Vercel (easiest):** push this folder to GitHub, import the repo in Vercel, deploy. Add any env vars from `.env.example` in Project Settings → Environment Variables.

**Any Node host / VPS:**

```bash
npm install
npm run build
npm run start   # serves on port 3000; put HTTPS (e.g. Caddy/Nginx + Let's Encrypt) in front
```

Always serve over **HTTPS** in production — the HSTS header assumes it.

## Security summary

Strict CSP and security headers on every route, no external scripts/trackers/fonts, server-side form validation (zod), honeypot, per-IP rate limiting, origin check, payload limits, generic error responses, no secrets in client code. Full details and the production checklist (shared rate-limit store, CAPTCHA option, dependency updates) are in [SECURITY.md](SECURITY.md).

No website is 100% secure — keep dependencies updated (`npm audit`, `npm update`) and follow the checklist before launch.
