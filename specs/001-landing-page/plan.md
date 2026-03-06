# Implementation Plan: Landing Page

**Branch**: `001-landing-page` | **Date**: 2026-03-06 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-landing-page/spec.md`

## Summary

Build a single-page landing site for Pagellix Studio — a professional service
studio offering "sites web augmentés" and "extensions navigateur pour
l'automatisation". The page includes Hero, Services, Portfolio, Articles
(fetched from Medium), and Contact Form sections with dark/light theme toggle,
full SEO with JSON-LD (`ProfessionalService`), and a footer linking to a
"Mentions légales" page. All content is in French with proper diacritics.
Built with Next.js App Router, TypeScript, Tailwind CSS, and shadcn/ui.
Contact form uses Resend via server action.

## Technical Context

**Language/Version**: TypeScript 5.x (strict mode) on Node.js >= 18 LTS
**Primary Dependencies**: Next.js (latest stable, App Router), Tailwind CSS,
shadcn/ui, next-themes, Zod, Resend, Lucide React (icons)
**Storage**: Static JSON files (profile, services, projects); Medium RSS
feed parsed at build time (SSG)
**Testing**: Vitest + Testing Library (if tests requested)
**Target Platform**: Vercel (edge/serverless), modern browsers
**Project Type**: Web application (single-page marketing site + /mentions-legales)
**Performance Goals**: LCP < 2.5s, INP < 200ms, CLS < 0.1, Lighthouse 90+
**Constraints**: No AI mentions in user-facing content; all text in French
with proper accents; Resend API key required as env var
**Scale/Scope**: 2 routes (/ and /mentions-legales), ~10 components, single developer

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Status | Notes |
|-----------|--------|-------|
| I. Component-First Design | PASS | All sections built as shadcn/ui-based components in `components/sections/` and `components/ui/` |
| II. Performance & Accessibility | PASS | SSG, `next/image`, `next/font`, semantic HTML, WCAG 2.1 AA, keyboard navigation |
| III. Type Safety | PASS | `strict: true`, Zod for Medium RSS + contact form, explicit interfaces for all entities |
| IV. Design System Fidelity | PASS | Tailwind tokens only, shadcn/ui variants, no hard-coded values |
| V. SEO & Content Strategy | PASS | `metadata` API, `sitemap.ts`, `robots.ts`, JSON-LD `ProfessionalService`, SSG for all pages |

No violations. All gates pass.

## Project Structure

### Documentation (this feature)

```text
specs/001-landing-page/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output
└── tasks.md             # Phase 2 output (/speckit.tasks command)
```

### Source Code (repository root)

```text
app/
├── layout.tsx                # Root layout: lang="fr", next/font, ThemeProvider, metadata
├── page.tsx                  # Landing page: assembles all sections
├── sitemap.ts                # Dynamic sitemap generation
├── robots.ts                 # Robots.txt config
├── mentions-legales/
│   └── page.tsx              # Mentions légales page
└── actions/
    └── contact.ts            # Server action: Resend email

components/
├── ui/                       # shadcn/ui primitives (Button, Card, Input, etc.)
├── sections/
│   ├── hero.tsx              # Hero section
│   ├── services.tsx          # Services section
│   ├── portfolio.tsx         # Portfolio section
│   ├── articles.tsx          # Articles section (Medium cards)
│   └── contact-form.tsx      # Contact form section
├── layout/
│   ├── navbar.tsx            # Sticky navbar with section links + theme toggle
│   └── footer.tsx            # Footer: copyright, year, mentions légales link
└── theme-toggle.tsx          # Dark/light mode toggle button

data/
├── profile.json              # Developer/studio profile
├── services.json             # Service offerings
└── projects.json             # Portfolio projects

lib/
├── types.ts                  # TypeScript interfaces (Profile, Service, Project, Article, ContactForm)
├── schemas.ts                # Zod schemas (contact form, Medium RSS)
├── medium.ts                 # Medium RSS feed fetcher + parser
└── metadata.ts               # Shared metadata + JSON-LD generator

public/
├── images/
│   └── projects/             # Portfolio project thumbnails
└── og-image.png              # Open Graph default image
```

**Structure Decision**: Next.js App Router single-project structure. All
components follow constitution: shared UI in `components/ui/`, feature
sections in `components/sections/`, layout in `components/layout/`. Static
data in `data/` as JSON. Utility code in `lib/`.

## Complexity Tracking

No constitution violations. No complexity justifications needed.
