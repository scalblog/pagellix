# Research: Landing Page

**Date**: 2026-03-06
**Branch**: `001-landing-page`

## R1: Medium RSS Feed Integration

**Decision**: Parse Medium RSS feed at build time via `https://medium.com/feed/@scalblog`

**Rationale**: Medium exposes a public RSS feed at `/feed/@username`. This
avoids API authentication and rate limits. Parsing XML at build time (SSG)
means zero runtime dependency on Medium availability. If the feed fails at
build time, the articles section gracefully degrades to the "Lire + d'articles"
placeholder card.

**Alternatives considered**:
- Medium API (deprecated/limited, requires OAuth)
- Scraping Medium pages (fragile, ToS violation risk)
- Manual article data in JSON (defeats auto-update purpose)

**Implementation notes**:
- Use native `fetch` + a lightweight XML parser (e.g., `fast-xml-parser`)
  to parse RSS at build time in a `lib/medium.ts` utility
- Extract: title, pubDate, description (excerpt), link, thumbnail (from
  `content:encoded` or `media:thumbnail`)
- Validate parsed data with Zod schema
- Cache via Next.js ISR (`revalidate: 86400`) to refresh daily without
  full rebuild

## R2: Resend Email Integration

**Decision**: Use `resend` npm package with Next.js server action

**Rationale**: Resend offers a simple API, generous free tier (100 emails/day),
and first-class Next.js support. Server actions keep the API key server-side
with no exposed endpoint.

**Alternatives considered**:
- SendGrid (heavier SDK, complex setup for simple use case)
- Formspree (external dependency, less control over UX)
- EmailJS (client-side, exposes credentials)
- Nodemailer + SMTP (requires SMTP server management)

**Implementation notes**:
- `RESEND_API_KEY` env var required
- Server action in `app/actions/contact.ts` validates with Zod then sends
- Return `{ success: boolean; error?: string }` for client feedback
- Rate limit: consider basic in-memory throttle or rely on Resend's built-in

## R3: Theme Switching (Dark/Light Mode)

**Decision**: Use `next-themes` with Tailwind CSS dark mode class strategy

**Rationale**: `next-themes` is the de facto standard for Next.js theme
switching. It handles SSR hydration, system preference detection, localStorage
persistence, and prevents FOUC (flash of unstyled content) via a script
injected before paint.

**Alternatives considered**:
- Custom context + localStorage (reinvents what next-themes solves)
- CSS media queries only (no user toggle, no persistence)

**Implementation notes**:
- Wrap app in `<ThemeProvider attribute="class" defaultTheme="system">`
- Tailwind config: `darkMode: "class"`
- Toggle component uses shadcn/ui `Button` with `Moon`/`Sun` icons from
  Lucide React

## R4: JSON-LD Structured Data

**Decision**: Inline `<script type="application/ld+json">` in root layout
with `ProfessionalService` schema

**Rationale**: Google recommends JSON-LD for structured data. The
`ProfessionalService` schema accurately represents a studio offering web
development and browser extension services.

**Alternatives considered**:
- `Person` schema (less appropriate for a studio/agency)
- Microdata (harder to maintain, Google prefers JSON-LD)
- RDFa (less common, same Google preference issue)

**Implementation notes**:
- Generate JSON-LD from `data/profile.json` + `data/services.json` in
  `lib/metadata.ts`
- Include: name, description (mentioning "sites web augmentés" and
  "extensions navigateur"), url, logo, contactPoint, areaServed, serviceType
- Validate with Google Rich Results Test before deployment

## R5: Navigation with Active Section Highlighting

**Decision**: Intersection Observer API for scroll-based section detection

**Rationale**: Native browser API, no dependencies, performant. Each section
registers with an observer; the navbar highlights the corresponding link
when a section enters the viewport.

**Alternatives considered**:
- Scroll event listener + offset calculation (less performant, janky)
- Third-party scroll-spy library (unnecessary dependency)

**Implementation notes**:
- Custom hook `useActiveSection` using `IntersectionObserver` with
  `threshold: 0.3` and `rootMargin`
- Smooth scroll via `scroll-behavior: smooth` or `scrollIntoView({ behavior: 'smooth' })`
- Navbar links use anchor hrefs (`#hero`, `#services`, etc.)

## R6: Image Optimization

**Decision**: `next/image` for all images, `next/font` for typography

**Rationale**: Constitution principle II mandates these. `next/image` provides
automatic WebP/AVIF conversion, lazy loading, responsive srcset, and blur
placeholders. `next/font` eliminates layout shift from font loading.

**Implementation notes**:
- Portfolio thumbnails: static imports or `public/images/projects/`
- OG image: `public/og-image.png` (1200x630px)
- Font: load via `next/font/google` (or local) in root layout
