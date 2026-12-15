# MODERN-ARC — Client Assets & Content Readiness Checklist

This checklist separates **approved production assets** from **development/staging draft copy and temporary illustrative visuals**.  
Unverified facts (founding year, client names/logos, founder identity, management bios, addresses, and operational statistics) are strictly gated out of public production until confirmed.

---

## 1. Brand Identity & Official Assets

- [ ] **Official Modern-Arc Logo** (Vector SVG + high-res transparent PNG in light/dark variations)
  - _Current state:_ Interim geometric architectural monogram + `MODERN-ARC` typographic mark in `src/components/ui/BrandLogo.tsx`.
- [ ] **Brand Guidelines** (Official colour specs, logo clear-space rules, monochrome client logo rules)
  - _Current state:_ Built against proposed Deep Forest (`#14231F`), Warm Off-White (`#F5F3EE`), Charcoal (`#202221`), and Muted Gold (`#C39A58`) system in `src/styles/tokens.css`.
- [ ] **Favicon / App Icon** (`public/favicon.ico`, `src/app/icon.tsx` or official icon files)

## 2. Verified Company Information (`src/data/company.ts`)

- [ ] **Official Company Tagline** (Currently proposed draft: `"People. Operations. Possibilities."`)
- [ ] **Company Introduction Copy** (Hero, Home intro, and About story copy are draft editorial copy pending sign-off)
- [ ] **Establishment Year** (`establishedYear: null` — omitted from public copy until confirmed)
- [ ] **Company Milestones / Timeline** (`src/data/company.ts -> milestones`, currently empty; timeline remains hidden in production until verified)
- [ ] **Approved Vision & Mission Statements** (Currently proposed draft copy marked `status: "draft"`)
- [ ] **Approved Core Values** (Currently proposed list marked `status: "draft"`)
- [ ] **Verified Organisation Structure** (Confirm exact department names, reporting lines, and regional offices in `src/data/company.ts`)
- [ ] **Approved Certifications / Accreditations** (Optional; none invented)

## 3. Contact & Communication Configuration (`.env.local` & `src/data/company.ts`)

- [ ] **Official Phone Number** (`NEXT_PUBLIC_CONTACT_PHONE`)
- [ ] **Official WhatsApp Number** in international format (`NEXT_PUBLIC_WHATSAPP_NUMBER`)
- [ ] **Official Corporate Email Address** (`NEXT_PUBLIC_CONTACT_EMAIL`)
- [ ] **Registered Office Address & Business Location** (`NEXT_PUBLIC_OFFICE_ADDRESS`, `NEXT_PUBLIC_OFFICE_LOCATION`)
- [ ] **Google Maps Link & Optional Embed URL** (`NEXT_PUBLIC_MAPS_URL`, `NEXT_PUBLIC_MAPS_EMBED_URL`)
- [ ] **Approved Social Media URLs** (`NEXT_PUBLIC_SOCIAL_LINKEDIN`, `NEXT_PUBLIC_SOCIAL_INSTAGRAM`, `NEXT_PUBLIC_SOCIAL_FACEBOOK`)
- [ ] **Enquiry Email / Form Provider Credentials** (`RESEND_API_KEY` + `ENQUIRY_TO_EMAIL` + `ENQUIRY_FROM_EMAIL`, OR `ENQUIRY_WEBHOOK_URL`)
  - _Important:_ Online form submission is intentionally disabled with an honest notice until one of these server-side providers is configured.

## 4. Service Content Sign-Off (`src/data/services.ts`)

- [ ] **01 — Manpower Supply** (Confirm exact skilled/unskilled trades, industries served, recruitment/deployment process, and contractual SLAs)
- [ ] **02 — Logistics** (Confirm warehousing/distribution/supply chain coordination scope)
- [ ] **03 — Trading** (Confirm B2B product categories, sourcing regions, and supply scope)
- [ ] **04 — Contracting** (Confirm civil/MEP/industrial/labour contracting scope & licensing)
- [ ] **05 — Transportation** (Confirm fleet/commercial freight/goods movement capabilities)

## 5. Leadership & Team (`src/data/leadership.ts`)

- [ ] **Founder Profile** (`isApproved: false` — **hidden in public production**)
  - Full name & designation
  - Real high-resolution portrait (`public/images/leadership/founder.webp`)
  - Professional background, experience, role, and approved leadership message
- [ ] **Management Team** (Empty / `isApproved: false` — **hidden in public production**)
  - Verified names, designations, brief bios, and real photographs (`public/images/leadership/*.webp`)

## 6. Approved Client Portfolio (`src/data/clients.ts`)

- [ ] **Approved Client Logos & Descriptions** (`isApproved: false` — **unapproved records hidden in public production**)
  - Client company name & official vector/transparent logo (`public/images/clients/*.svg` or `.webp`)
  - Brief company description, industry/sector, services provided by Modern-Arc, and optional website URL
  - Written permission for monochrome-to-colour hover display

## 7. Operational Photography Inventory (`public/images/`)

> **Important Notice:** All photography currently placed in `public/images/` consists of **temporary illustrative visuals** created for layout, colour-grading, and art-direction evaluation during development. They do **not** depict real Modern-Arc facilities, staff, or client sites, and carry no caption claiming to do so. Replace every slot below with authentic, high-resolution client photography prior to launch.

| Asset Path                                          | Intended Slot                                             | Status                       |
| --------------------------------------------------- | --------------------------------------------------------- | ---------------------------- |
| `public/images/hero/home-hero.webp`                 | Home Hero editorial visual (workforce & facility)         | Temporary illustrative asset |
| `public/images/company/intro-operations.webp`       | Home Company Intro split visual                           | Temporary illustrative asset |
| `public/images/services/manpower-primary.webp`      | Home Featured Vertical & Services Manpower primary visual | Temporary illustrative asset |
| `public/images/services/manpower-coordination.webp` | Services Manpower secondary workforce capability visual   | Temporary illustrative asset |
| `public/images/services/logistics.webp`             | Logistics vertical visual                                 | Temporary illustrative asset |
| `public/images/services/trading.webp`               | Trading vertical visual                                   | Temporary illustrative asset |
| `public/images/services/contracting.webp`           | Contracting vertical visual                               | Temporary illustrative asset |
| `public/images/services/transportation.webp`        | Transportation vertical visual                            | Temporary illustrative asset |
| `public/images/company/advantage-operations.webp`   | Home "Why Choose Us" supporting visual                    | Temporary illustrative asset |
| `public/images/hero/services-hero.webp`             | Services page wide hero visual                            | Temporary illustrative asset |
| `public/images/hero/about-hero.webp`                | About page hero visual                                    | Temporary illustrative asset |
| `public/images/company/about-story.webp`            | About Company Story operational spread                    | Temporary illustrative asset |

## 8. Hosting & Domain (`Section 18 & 22`)

- [ ] **Production Domain & DNS** (Set `NEXT_PUBLIC_SITE_URL` in production environment)
- [ ] **Enable Search Indexing** (`NEXT_PUBLIC_ALLOW_INDEXING=true` only on approved production domain)
- [ ] **HTTPS / SSL Certificate** (Automatic on Vercel / reverse proxy)
