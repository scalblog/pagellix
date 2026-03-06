# Tasks: Landing Page

**Input**: Design documents from `/specs/001-landing-page/`
**Prerequisites**: plan.md (required), spec.md (required), research.md, data-model.md, contracts/

**Tests**: Not explicitly requested in the specification. Test tasks are omitted.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

---

## Phase 1: Setup

**Purpose**: Project initialization and base configuration

- [x] T001 Initialize Next.js project with TypeScript, Tailwind CSS, and App Router in the repository root
- [x] T002 Install dependencies: shadcn/ui (via CLI), next-themes, zod, resend, fast-xml-parser, lucide-react
- [x] T003 [P] Configure TypeScript strict mode (`strict: true`) in `tsconfig.json`
- [x] T004 [P] Configure Tailwind with `darkMode: "class"` in `tailwind.config.ts`
- [x] T005 [P] Initialize shadcn/ui and install required components (Button, Card, Input, Textarea, Label, Badge) via `npx shadcn@latest init` and `npx shadcn@latest add`
- [x] T006 [P] Create `.env.example` with `RESEND_API_KEY` and `CONTACT_EMAIL` placeholders
- [x] T007 [P] Create project directory structure: `components/sections/`, `components/layout/`, `data/`, `lib/`, `public/images/projects/`

**Checkpoint**: Project scaffolded, dependencies installed, ready for foundational code.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Shared types, schemas, data files, and layout infrastructure that ALL user stories depend on

**CRITICAL**: No user story work can begin until this phase is complete

- [x] T008 Define TypeScript interfaces (Profile, SocialLink, Service, Project, Article, ContactFormData, ContactResponse) in `lib/types.ts` per data-model.md
- [x] T009 [P] Define Zod schemas (contactSchema, articleSchema) in `lib/schemas.ts` per contracts
- [x] T010 [P] Create `data/profile.json` with Pagellix Studio profile data (name, title, description, email, url, ogImage, socialLinks) — all text in French with proper diacritics
- [x] T011 [P] Create `data/services.json` with service offerings (minimum 3 services across "web" and "extension" categories) — all text in French with proper diacritics
- [x] T012 [P] Create `data/projects.json` with portfolio projects (4-6 items with id, title, description, image, technologies, url) — all text in French with proper diacritics
- [x] T013 Create root layout in `app/layout.tsx`: set `lang="fr"`, configure `next/font`, wrap children with `ThemeProvider` from next-themes (`attribute="class"`, `defaultTheme="system"`), add base metadata (title, description in French)
- [x] T014 [P] Create OG image placeholder at `public/og-image.png` (1200x630px)

**Checkpoint**: Foundation ready — all shared infrastructure in place, user story implementation can begin.

---

## Phase 3: User Story 1 — Hero Section (Priority: P1) MVP

**Goal**: Visitor sees a compelling hero with studio name, tagline, and CTAs that scroll to portfolio and contact sections.

**Independent Test**: Navigate to `/` and verify hero displays studio name, professional title, tagline, and CTA buttons. Click CTAs to verify smooth scroll.

### Implementation for User Story 1

- [x] T015 [US1] Create hero section component in `components/sections/hero.tsx`: display studio name, title, tagline from `data/profile.json`, primary CTA ("Voir nos réalisations" → `#portfolio`), secondary CTA ("Nous contacter" → `#contact`), social links, responsive layout, semantic HTML (`<section>`)
- [x] T016 [US1] Create landing page in `app/page.tsx`: import and render Hero section with `id="hero"`, pass profile data as props

**Checkpoint**: Hero section functional, CTAs scroll targets will work once target sections exist.

---

## Phase 4: User Story 2 — Services Section (Priority: P1)

**Goal**: Visitor discovers the studio's service offerings in a visually appealing grid.

**Independent Test**: Scroll to services section and verify at least 3 service cards with title, description, icon, covering both "web" and "extension" categories.

### Implementation for User Story 2

- [x] T017 [US2] Create services section component in `components/sections/services.tsx`: render service cards from `data/services.json` in a responsive grid, each card with Lucide icon, title, description, use shadcn/ui Card component, semantic HTML (`<section id="services">`)
- [x] T018 [US2] Add Services section to `app/page.tsx` below Hero, pass services data as props

**Checkpoint**: Services section displays all offerings independently.

---

## Phase 5: User Story 3 — Portfolio Section (Priority: P1)

**Goal**: Visitor browses project cards with images, descriptions, and links to live projects.

**Independent Test**: Scroll to portfolio section, verify project cards with thumbnail (next/image), title, description, tech badges, and external link (opens new tab). Check mobile stacking.

### Implementation for User Story 3

- [x] T019 [P] [US3] Add placeholder project thumbnail images to `public/images/projects/` (one per project in projects.json)
- [x] T020 [US3] Create portfolio section component in `components/sections/portfolio.tsx`: render project cards from `data/projects.json` using shadcn/ui Card, `next/image` for thumbnails with fallback placeholder on error, technology badges, external link with `target="_blank"` and `rel="noopener noreferrer"`, responsive grid (stacks on mobile), semantic HTML (`<section id="portfolio">`)
- [x] T021 [US3] Add Portfolio section to `app/page.tsx` below Services, pass projects data as props

**Checkpoint**: Portfolio section fully functional with images, links open in new tabs.

---

## Phase 6: User Story 5 — Contact Form (Priority: P1)

**Goal**: Visitor submits a contact form that sends an email via Resend, with inline validation and success/error feedback.

**Independent Test**: Fill form with valid data, submit, verify success message and form reset. Test invalid email and empty fields for inline errors.

### Implementation for User Story 5

- [x] T022 [US5] Implement `sendContactEmail` server action in `app/actions/contact.ts` per contract: validate with Zod contactSchema, send email via Resend, return `ContactResponse` with French error messages
- [x] T023 [US5] Create contact form section component in `components/sections/contact-form.tsx`: form with shadcn/ui Input, Textarea, Label for name, email, subject (optional), message; client-side Zod validation with inline French error messages; submit via server action; success/error toast/notification; form reset on success; semantic HTML (`<section id="contact">`)
- [x] T024 [US5] Add Contact Form section to `app/page.tsx` below Portfolio (articles will be inserted between them later), pass no external data (self-contained form)

**Checkpoint**: Contact form sends emails, validates inputs, shows feedback — independently functional.

---

## Phase 7: User Story 4 — Articles Section (Priority: P2)

**Goal**: Visitor sees 3 recent Medium articles plus a "Lire + d'articles" placeholder card.

**Independent Test**: Scroll to articles section, verify 3 article cards with title, date, excerpt, link to Medium (new tab), plus a 4th "Lire + d'articles" card linking to `https://medium.com/@scalblog`.

### Implementation for User Story 4

- [x] T025 [US4] Implement Medium RSS feed fetcher in `lib/medium.ts` per contract: fetch from `https://medium.com/feed/@scalblog`, parse XML with fast-xml-parser, strip HTML from excerpts, extract thumbnails, validate with Zod articleSchema, return Article[], graceful degradation (return `[]` on failure)
- [x] T026 [US4] Create articles section component in `components/sections/articles.tsx`: render 3 article cards from Medium data using shadcn/ui Card (title, formatted date, excerpt, link to Medium in new tab), plus a 4th placeholder card with "Lire + d'articles" text linking to `https://medium.com/@scalblog` in new tab; if no articles fetched show only placeholder card; responsive grid; semantic HTML (`<section id="articles">`)
- [x] T027 [US4] Update `app/page.tsx`: fetch articles via `fetchMediumArticles("scalblog", 3)` at page level (server component, ISR revalidate 86400), insert Articles section between Portfolio and Contact Form, pass articles as props

**Checkpoint**: Articles section displays Medium content or gracefully degrades.

---

## Phase 8: User Story 6 — Dark/Light Mode (Priority: P2)

**Goal**: Visitor toggles theme; all sections update consistently; preference persists across reloads; defaults to OS preference.

**Independent Test**: Click theme toggle, verify all sections switch. Reload page, verify persistence. Clear localStorage, verify OS preference is respected.

### Implementation for User Story 6

- [x] T028 [US6] Create theme toggle component in `components/theme-toggle.tsx`: shadcn/ui Button with Moon/Sun Lucide icons, use `useTheme()` from next-themes, toggle between light/dark, accessible label
- [x] T029 [US6] Verify all section components use Tailwind `dark:` variants for colors, backgrounds, borders, and text — update any section that doesn't have proper dark mode support
- [x] T030 [US6] Integrate theme toggle into the navbar (T031) — this task depends on T031 existing; if navbar not yet built, build toggle standalone and integrate in Phase 9 foundational navbar task

**Checkpoint**: Theme toggle works across all sections with no FOUC.

---

## Phase 9: User Story 7 — SEO & JSON-LD (Priority: P2)

**Goal**: Page has complete SEO: metadata, Open Graph, JSON-LD ProfessionalService, sitemap, robots.

**Independent Test**: Inspect page source for meta tags, OG tags, JSON-LD script. Request `/sitemap.xml` and `/robots.txt`. Validate JSON-LD with Google Rich Results Test.

### Implementation for User Story 7

- [x] T031 [US7] Create metadata and JSON-LD generator in `lib/metadata.ts`: generate `ProfessionalService` JSON-LD from `data/profile.json` + `data/services.json` (include name, description mentioning "sites web augmentés" and "extensions navigateur pour l'automatisation", url, serviceType, contactPoint), export shared metadata object with French title, description, OG tags (og:title, og:description, og:image)
- [x] T032 [US7] Update `app/layout.tsx`: import and apply metadata from `lib/metadata.ts`, embed JSON-LD script tag in the `<head>`
- [x] T033 [P] [US7] Create sitemap in `app/sitemap.ts`: export default function returning entries for `/` and `/mentions-legales` with lastModified dates
- [x] T034 [P] [US7] Create robots config in `app/robots.ts`: allow all crawlers, reference sitemap URL

**Checkpoint**: SEO fully configured, structured data valid.

---

## Phase 10: Layout & Navigation

**Purpose**: Navbar with scroll-spy, footer, and page assembly

- [x] T035 Create `useActiveSection` custom hook in `lib/hooks/use-active-section.ts`: IntersectionObserver-based scroll spy tracking which section (`hero`, `services`, `portfolio`, `articles`, `contact`) is currently in viewport
- [x] T036 Create navbar component in `components/layout/navbar.tsx`: sticky top navbar with Pagellix Studio logo/name, section links (`#hero`, `#services`, `#portfolio`, `#articles`, `#contact`) with active highlighting via `useActiveSection`, theme toggle button, responsive mobile menu (hamburger), smooth scroll on click, all labels in French
- [x] T037 Create footer component in `components/layout/footer.tsx`: "© Pagellix Studio" + dynamic current year, link to `/mentions-legales`, semantic HTML (`<footer>`)
- [x] T038 Create mentions légales page in `app/mentions-legales/page.tsx`: legal information page with own metadata (title, description in French), back link to homepage
- [x] T039 Update `app/layout.tsx` to include Navbar and Footer wrapping `{children}`
- [x] T040 Update `app/page.tsx` to finalize section order: Hero → Services → Portfolio → Articles → Contact Form, ensure all sections have correct `id` attributes for scroll navigation

**Checkpoint**: Full page assembled with working navigation, footer, and mentions légales page.

---

## Phase 11: Polish & Cross-Cutting Concerns

**Purpose**: Responsive refinements, accessibility, and final validation

- [x] T041 [P] Responsive audit: verify all sections render correctly from 320px to 2560px, fix any overflow or layout issues
- [x] T042 [P] Accessibility audit: verify keyboard navigation through navbar, form, and all interactive elements; verify WCAG 2.1 AA contrast in both themes; add aria-labels where needed
- [x] T043 [P] Add smooth scroll CSS (`scroll-behavior: smooth`) to the HTML element via Tailwind config or global styles
- [x] T044 [P] Add `scroll-margin-top` to each section to account for sticky navbar height
- [x] T045 Verify all French text uses proper diacritics (é, è, ê, à, â, ù, û, ô, î, ï, ç) across all components, data files, and metadata — no unaccented French
- [x] T046 Run `npm run build` and verify zero TypeScript errors, zero lint errors, successful static generation
- [x] T047 Run Lighthouse audit and verify 90+ scores for Performance, Accessibility, Best Practices, and SEO

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — start immediately
- **Foundational (Phase 2)**: Depends on Phase 1 — BLOCKS all user stories
- **US1 Hero (Phase 3)**: Depends on Phase 2 — first section to build
- **US2 Services (Phase 4)**: Depends on Phase 2 — can parallel with US1
- **US3 Portfolio (Phase 5)**: Depends on Phase 2 — can parallel with US1/US2
- **US5 Contact (Phase 6)**: Depends on Phase 2 — can parallel with US1-US3
- **US4 Articles (Phase 7)**: Depends on Phase 2 — can parallel with P1 stories
- **US6 Theme (Phase 8)**: Depends on Phase 2 + at least one section existing
- **US7 SEO (Phase 9)**: Depends on Phase 2 (data files)
- **Layout (Phase 10)**: Depends on all section components existing (Phases 3-9)
- **Polish (Phase 11)**: Depends on Layout (Phase 10)

### User Story Dependencies

- **US1 (Hero)**: Independent after Phase 2
- **US2 (Services)**: Independent after Phase 2
- **US3 (Portfolio)**: Independent after Phase 2
- **US5 (Contact)**: Independent after Phase 2
- **US4 (Articles)**: Independent after Phase 2
- **US6 (Theme)**: Needs sections to exist for dark mode verification
- **US7 (SEO)**: Needs data files from Phase 2

### Within Each User Story

- Models/data before components
- Components before page integration
- Core implementation before polish

### Parallel Opportunities

- T003, T004, T005, T006, T007 can all run in parallel (Phase 1)
- T009, T010, T011, T012, T014 can all run in parallel (Phase 2)
- US1, US2, US3, US5 can all start in parallel after Phase 2
- US4, US6, US7 can all start in parallel after Phase 2
- T033, T034 can run in parallel (sitemap + robots)
- T041, T042, T043, T044 can all run in parallel (Polish)

---

## Implementation Strategy

### MVP First (User Stories 1-3 + 5)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational
3. Complete Phases 3-6: Hero + Services + Portfolio + Contact (all P1)
4. **STOP and VALIDATE**: All P1 stories functional
5. Add Layout (Phase 10) for navigation
6. Deploy MVP

### Incremental Delivery

1. Setup + Foundational → Foundation ready
2. Add Hero + Services + Portfolio + Contact → Core MVP
3. Add Articles (Medium) → Content enrichment
4. Add Dark/Light Mode → UX polish
5. Add SEO + JSON-LD → Discoverability
6. Layout + Polish → Ship-ready

### Parallel Developer Strategy

With 2+ tasks in parallel:

1. Complete Setup + Foundational together
2. Once Phase 2 done:
   - Stream A: US1 (Hero) → US2 (Services) → US3 (Portfolio)
   - Stream B: US5 (Contact) → US4 (Articles) → US6 (Theme)
3. Converge: US7 (SEO) → Layout → Polish

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- All user-facing text MUST be in French with proper diacritics
- No AI/artificial intelligence mentions in any content
- Commit after each task or logical group using Conventional Commits
- Total tasks: 47
