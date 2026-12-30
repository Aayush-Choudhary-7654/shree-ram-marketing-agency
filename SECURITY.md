# Security

This site is hardened by default, but **no website is 100% secure**. This document explains what is already in place and what you must do before/after launch.

## What's already included

### Response headers (`next.config.ts`, every route)
- **Content-Security-Policy** — same-origin only (`default-src 'self'`), no objects/frames, `frame-ancestors 'none'` (clickjacking protection), `base-uri 'self'`, `form-action 'self'`, `upgrade-insecure-requests`. Fonts and images are local, so nothing external needs allow-listing. `'unsafe-inline'` is present only because Next.js/Tailwind require it for bootstrap scripts/styles.
- **Strict-Transport-Security** (HSTS, 2 years, subdomains, preload-ready)
- **X-Content-Type-Options: nosniff**
- **X-Frame-Options: DENY**
- **Referrer-Policy: strict-origin-when-cross-origin**
- **Permissions-Policy** — camera, microphone, geolocation, payment, USB etc. all disabled
- **Cross-Origin-Opener-Policy / Cross-Origin-Resource-Policy: same-origin**
- `poweredByHeader: false` — framework version is not advertised
- Image optimizer restricted to local images (`remotePatterns: []`), so it can't be abused as an open proxy

### Enquiry API (`app/api/enquiry/route.ts`)
- **Server-side validation** with zod: strict schema, length caps on every field, email format, service allow-list; unknown keys are stripped
- **Same-origin check** on POST (rejects cross-site submissions)
- **Payload size limit** (10 KB) checked before parsing
- **Honeypot field** — bots that fill it get a fake success; nothing is stored
- **Per-IP rate limiting** (5 enquiries / 10 minutes)
- **Generic error messages** — no stack traces, validation internals or server details leak to clients; responses are `Cache-Control: no-store`
- **No `dangerouslySetInnerHTML` anywhere**, and user input is never rendered as HTML (XSS-safe by construction; React escapes text by default)
- **No secrets in client code** — only `.env.example` is included; real values belong in `.env.local` / your host's env settings (`.gitignore` blocks env files from being committed)

### Privacy-friendly by default
No analytics, trackers, external fonts or third-party embeds. Visitors' browsers only talk to your domain.

## Production checklist (do these before launch)

1. **HTTPS everywhere.** Deploy behind HTTPS (Vercel does this automatically; on a VPS use Caddy/Nginx + Let's Encrypt). HSTS only helps once HTTPS works — test before submitting to the HSTS preload list.
2. **Replace the placeholders.** Real email/phone/socials in `lib/data.ts`; set your real domain in `metadataBase` (`app/layout.tsx`).
3. **Wire enquiry delivery.** The API currently validates and logs enquiries server-side. Add your email/CRM provider at the marked `EDIT ME / TODO` in `app/api/enquiry/route.ts`, reading API keys from environment variables — never hard-code keys, never prefix secrets with `NEXT_PUBLIC_`.
4. **Shared rate-limit store.** The built-in limiter is in-memory, so on serverless/multi-instance hosting each instance counts separately. For real enforcement, swap in Upstash Redis / Vercel KV (env vars sketched in `.env.example`).
5. **Consider bot protection.** If spam appears despite the honeypot + rate limit, add Cloudflare Turnstile (or reCAPTCHA) and verify the token server-side in the enquiry route. Remember to extend the CSP deliberately for its script/frame origins.
6. **Trusted proxy headers.** The rate limiter reads `x-forwarded-for`. Only trust it behind a proxy that overwrites it (Vercel/Cloudflare do). If you self-host, configure your reverse proxy accordingly.
7. **Keep dependencies updated.** Run `npm audit` regularly and `npm update` for patches; enable Dependabot/Renovate on your repo. Most real-world compromises come from outdated packages.
8. **Protect accounts.** Strong unique passwords + 2FA on your domain registrar, hosting, GitHub and email. The site is only as secure as the accounts that control it.
9. **Backups & logs.** Keep the code in Git; set a sensible log-retention policy (enquiry logs contain personal data — names/emails). Comply with applicable privacy law (e.g. India's DPDP Act) for enquiry data you store.
10. **If you add features** (CMS, login, payments, embeds): re-review the CSP, validate all input server-side, use a well-maintained auth/payment provider instead of rolling your own, and never store card data yourself.

## Reporting issues

If you find a security problem with this codebase, fix it in your copy and consider sharing the fix with whoever maintains the site. Do not test attacks against other people's deployments.
