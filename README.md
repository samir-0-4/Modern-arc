# Modern-Arc Corporate Website

Production corporate portfolio website for **Modern-Arc**, showcasing its five integrated business divisions led by **Manpower Supply**, alongside **Logistics**, **Trading**, **Contracting**, and **Transportation**.

## Stack

- **Framework:** Next.js (App Router), React 19, TypeScript (`strict: true`)
- **Styling:** Tailwind CSS v4 + design system CSS tokens (`src/styles/tokens.css`)
- **Typography:** Self-hosted `Manrope`, `DM Sans`, and `IBM Plex Mono` via `next/font/local`
- **Motion:** GSAP + ScrollTrigger + Lenis smooth scroll (respects `prefers-reduced-motion`)
- **Forms & Validation:** React Hook Form + Zod + server-side validation (`src/app/api/enquiry/route.ts`)
- **Testing & Tooling:** Playwright, ESLint, Prettier

## Local Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## Updating Company Content & Client Assets

All content is centralised in `src/data/` so updates never require editing page layouts:

- `src/data/company.ts` — Company details, tagline, contact config, advantages, values, milestones, and organisation framework
- `src/data/services.ts` — All five business divisions (Manpower Supply marked `isPrimary: true`)
- `src/data/clients.ts` — Client portfolio records (only `isApproved: true` items appear in production)
- `src/data/leadership.ts` — Founder and management records (gated by `isApproved: true`)
- `src/data/navigation.ts` — Primary navigation routes

See [`CLIENT-ASSETS.md`](./CLIENT-ASSETS.md) for the complete inventory of outstanding official client assets and draft copy requiring sign-off, and [`DESIGN.md`](./DESIGN.md) for the visual system specification.

## Environment Variables

Configure `.env.local` (or Vercel/hosting environment variables) using `.env.example`:

- `NEXT_PUBLIC_SITE_URL` — Canonical domain (e.g. `https://www.modern-arc.com`)
- `NEXT_PUBLIC_ALLOW_INDEXING` — Set `"true"` only on production once ready for search engines
- `NEXT_PUBLIC_PREVIEW_MODE` — Keep `"false"` in production (prevents preview placeholders from appearing)
- `NEXT_PUBLIC_CONTACT_PHONE`, `NEXT_PUBLIC_WHATSAPP_NUMBER`, `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_OFFICE_ADDRESS`, `NEXT_PUBLIC_OFFICE_LOCATION`, `NEXT_PUBLIC_MAPS_URL`, `NEXT_PUBLIC_MAPS_EMBED_URL`
- `NEXT_PUBLIC_SOCIAL_LINKEDIN`, `NEXT_PUBLIC_SOCIAL_INSTAGRAM`, `NEXT_PUBLIC_SOCIAL_FACEBOOK`
- **Enquiry Delivery (Server-side only — never expose as `NEXT_PUBLIC_`):**
  - **Resend:** `RESEND_API_KEY`, `ENQUIRY_TO_EMAIL`, `ENQUIRY_FROM_EMAIL`
  - **Or Webhook:** `ENQUIRY_WEBHOOK_URL`, optional `ENQUIRY_WEBHOOK_SECRET`

> If neither Resend nor a Webhook endpoint is configured, online form submission disables itself with an inline configuration notice rather than simulating a fake success response.

## Verification & Scripts

```bash
npm run typecheck      # Strict TypeScript check
npm run lint           # ESLint (core-web-vitals + typescript + prettier)
npm run format:check   # Prettier check
npm run build          # Production static + route handler build
npm run start          # Run production server locally
npm run test:e2e       # Playwright E2E, responsive, and visual capture suite
```

## Deployment

### GitHub Pages (Automated via GitHub Actions)

The repository includes [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml) and `npm run build:pages` for static export (`output: "export"`, `basePath: "/Modern-arc"`, `.nojekyll`).

1. In your GitHub repository, open **Settings → Pages** and set **Source** to **GitHub Actions** (once enabled, every push to `main` builds and publishes to `https://samir-0-4.github.io/Modern-arc/`).
2. Optional: configure `NEXT_PUBLIC_FORM_ENDPOINT` (e.g. a Formspree/hosted form endpoint) and official contact values in **Settings → Secrets and variables → Actions → Variables** so static GitHub Pages builds deliver enquiries directly without a Node server.

### Vercel / Node Hosting

1. Push the repository to GitHub (never commit `.env*` secrets).
2. Import into Vercel or configure Node `20+` / `24` hosting.
3. Add production environment variables (`NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_ALLOW_INDEXING=true`, `NEXT_PUBLIC_PREVIEW_MODE=false`, official contact info, and `RESEND_API_KEY` / `ENQUIRY_TO_EMAIL` / `ENQUIRY_FROM_EMAIL` or `ENQUIRY_WEBHOOK_URL`).
4. Connect your custom domain with automatic HTTPS enabled.
