# MODERN-ARC — Design System & Art Direction

## 1. Brand Direction

- **Concept:** Premium Industrial Editorial — combining Swiss grid precision, contemporary architectural publishing, and grounded industrial operations.
- **Voice & Character:** Established, structured, restrained, reliable, and human. No SaaS hype copy, no decorative gradients, no floating blobs, and no fabricated statistics.
- **Primary Business Emphasis:** Manpower Supply is Modern-Arc's core vertical and receives ~2x visual and informational hierarchy on both the Home capability spread and the Services explorer.

## 2. Colour Architecture

| Token                     | Hex                         | Role                                                                | Contrast Notes                                       |
| ------------------------- | --------------------------- | ------------------------------------------------------------------- | ---------------------------------------------------- |
| `--color-forest`          | `#14231F`                   | Primary dark surface (Hero, Advantage band, Footer, Vision block)   | Primary dark ground; pairs with `#F5F3EE` (`14.4:1`) |
| `--color-forest-elevated` | `#1B2D28`                   | Dark interactive surface step & subtle card/row fill                | Distinct step from `#14231F` without drop shadows    |
| `--color-charcoal`        | `#202221`                   | Primary body ink on light grounds; dark conversion band             | `13.8:1` on `#F5F3EE`                                |
| `--color-offwhite`        | `#F5F3EE`                   | Primary light editorial background                                  | Warm architectural paper tone                        |
| `--color-white`           | `#FFFFFF`                   | Elevated interactive panels, form inputs, client popovers           | Clean crisp foreground contrast                      |
| `--color-gold`            | `#C39A58`                   | Restrained accent for dark-surface arrows, rules, active index bars | `6.18:1` on `#14231F` (WCAG AA pass)                 |
| `--color-bronze`          | `#8B672B`                   | Accessible accent ink & icon color on light backgrounds             | `4.68:1` on `#F5F3EE` (WCAG AA pass)                 |
| `--color-steel`           | `#B5B8B3`                   | Secondary text on dark surfaces (`#14231F` / `#202221`)             | `7.8:1` on `#14231F`                                 |
| `--color-muted`           | `#626B65`                   | Secondary text on light surfaces (`#F5F3EE` / `#FFFFFF`)            | `4.95:1` on `#F5F3EE`                                |
| `--color-border`          | `#D9DCD5`                   | Hairline rules and architectural dividers on light surfaces         | Subtle structural framing                            |
| `--color-border-dark`     | `rgba(245, 243, 238, 0.14)` | Hairline rules on dark surfaces                                     | Low-contrast structural rhythm                       |

### Colour Rules

- Never put `#C39A58` text on `#F5F3EE` or `#FFFFFF` (fails AA small-text contrast); use `--color-bronze` (`#8B672B`) or `--color-forest` (`#14231F`) for readable light-mode accents.
- No hue-to-hue gradients, glowing buttons, drop-shadow cards, or colored blobs.

## 3. Typography System

- **Headings:** `Manrope` (`--font-display`, weights `500`, `600`, `700`) via `next/font/google`
- **Body Copy:** `DM Sans` (`--font-sans`, weights `400`, `500`, `600`) via `next/font/google`
- **Technical / Section Indices:** `IBM Plex Mono` (`--font-mono`, weights `400`, `500`, `tabular-nums`) via `next/font/google`

### Fluid Scale

- **Hero Display:** `clamp(2.625rem, 5.5vw, 6rem)` (`42px–96px`), `line-height: 0.98`, `letter-spacing: -0.03em`
- **Page Display:** `clamp(2.25rem, 4.4vw, 4.75rem)` (`36px–76px`), `line-height: 1.03`, `letter-spacing: -0.025em`
- **Section Heading:** `clamp(1.75rem, 3.1vw, 3.25rem)` (`28px–52px`), `line-height: 1.08`, `letter-spacing: -0.02em`
- **Subheading:** `clamp(1.25rem, 1.75vw, 1.75rem)` (`20px–28px`), `line-height: 1.24`, `letter-spacing: -0.015em`
- **Body Text:** `clamp(1rem, 1.05vw, 1.0625rem)` (`16px–17px`), `line-height: 1.62`
- **Section Label / Metadata:** `0.75rem` (`12px`) to `0.8125rem` (`13px`), `IBM Plex Mono`, `letter-spacing: 0.06em`

## 4. Grid, Spacing & Geometry

- **Max Container Width:** `1440px` (`90rem`), centered with fluid horizontal gutter `clamp(1.25rem, 4.5vw, 5rem)` (`20px` mobile to `80px` desktop).
- **Grid Structure:** 12-column desktop (`lg+`), 6-column tablet (`md`), 4-column mobile (`base`).
- **Vertical Rhythm:** `4.5rem–7rem` (`72px–112px`) desktop section padding; `3rem–4.5rem` (`48px–72px`) mobile section padding.
- **Border Radius:**
  - Photographs: `0px` (sharp editorial crops)
  - Buttons: `2px`
  - Standard panels / inputs / popovers: `4px`
  - Floating contact assistant panel: `6px`

## 5. Signature Motion Grammar

- **GSAP + ScrollTrigger** paired with optional **Lenis** smooth scroll (automatically bypassed if `prefers-reduced-motion: reduce`).
- **Entrance:** Clipped masked line reveals for headlines (`650ms`–`800ms`, `power3.out`), subtle clip-path curtains for selected photography, restrained fade-in for secondary meta. Content renders cleanly without JS so SSR and slow networks never block visibility.
- **Micro-Interactions:** `180ms–320ms` CSS transitions on explicit properties (`transform`, `opacity`, `background-color`, `border-color`, `color`) — directional arrow shift (`4px`), bounded `scale(1.03)` image hover, animated nav underline rules. Zero infinite pulsing/bouncing animations.
