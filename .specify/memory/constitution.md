<!--
  Sync Impact Report
  ===================
  Version change: 1.0.0 -> 1.1.0
  Modified principles: N/A (initial adoption)
  Added sections:
    - Core Principles (5): Component-First, Performance & Accessibility,
      Type Safety, Design System Fidelity, SEO & Content Strategy
    - Technology Constraints
    - Development Workflow
    - Governance
  Removed sections: None
  Templates requiring updates:
    - .specify/templates/plan-template.md: N/A (generic, no updates needed)
    - .specify/templates/spec-template.md: N/A (generic, no updates needed)
    - .specify/templates/tasks-template.md: N/A (generic, no updates needed)
  Follow-up TODOs: None
-->

# Pagellix Studio Constitution

## Core Principles

### I. Component-First Design

- Every UI feature MUST be built as a reusable, composable component
  using shadcn/ui primitives or custom components extending them.
- Components MUST be self-contained with clearly defined props
  interfaces and no implicit dependencies on parent state.
- Shared components MUST live in `components/ui/`; feature-specific
  components MUST live in `components/[feature]/`.
- Direct DOM manipulation is prohibited; all interactions MUST flow
  through React state and props.

**Rationale**: A component-first architecture enables consistent UI,
faster iteration, and reliable composition across pages.

### II. Performance & Accessibility

- All pages MUST meet Core Web Vitals thresholds: LCP < 2.5s,
  INP < 200ms, CLS < 0.1.
- Images MUST use `next/image` with appropriate sizing, format, and
  lazy loading. Fonts MUST use `next/font`.
- All interactive elements MUST be keyboard-navigable and meet
  WCAG 2.1 AA contrast ratios.
- Semantic HTML elements MUST be used over generic `div`/`span`
  wrappers (e.g., `nav`, `main`, `section`, `article`, `button`).

**Rationale**: Performance and accessibility are not optional polish;
they directly impact SEO ranking, user retention, and legal compliance.

### III. Type Safety

- TypeScript strict mode MUST be enabled (`strict: true` in
  `tsconfig.json`). The `any` type is prohibited in application code.
- All component props MUST have explicit TypeScript interfaces or
  types. Inferred types are acceptable only for local variables.
- API responses and external data MUST be validated at the boundary
  (e.g., Zod schemas) before use in components.
- Type assertions (`as`) MUST be justified with a comment explaining
  why the assertion is safe.

**Rationale**: Strict typing catches errors at compile time, serves
as living documentation, and enables confident refactoring.

### IV. Design System Fidelity

- All spacing, color, typography, and radius values MUST use Tailwind
  design tokens defined in `tailwind.config.ts`. Hard-coded values
  (e.g., `px-[13px]`, `#3a7fc2`) are prohibited.
- shadcn/ui component variants MUST be used before creating custom
  styles. New variants MUST be added to the component definition,
  not applied ad-hoc.
- Figma designs are the source of truth for visual implementation.
  Deviations MUST be documented and approved.

**Rationale**: Token-based styling ensures visual consistency,
enables theming, and reduces design drift over time.

### V. SEO & Content Strategy

- All public pages MUST use Next.js `metadata` API for title,
  description, and Open Graph tags. Each page MUST have unique
  metadata.
- Static pages MUST prefer Static Site Generation (SSG) via
  `generateStaticParams`. Server-Side Rendering (SSR) MUST only
  be used when data changes per-request.
- A `sitemap.ts` and `robots.ts` MUST exist at the app root.
  Structured data (JSON-LD) MUST be added for key content pages.
- URL slugs MUST be human-readable and descriptive. Route groups
  MUST NOT leak implementation details into URLs.

**Rationale**: A studio website's primary purpose is discoverability;
SEO is a first-class architectural concern, not an afterthought.

## License

- **Type**: Proprietary (Private)
- All source code, assets, and documentation are the exclusive
  property of Pagellix Studio.
- Redistribution, modification, or use without written authorization
  is prohibited. See `LICENSE` at the project root.

## Technology Constraints

- **Framework**: Next.js (latest stable, App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS with shadcn/ui component library
- **Package Manager**: npm (or as configured in the repo)
- **Deployment**: Vercel (preferred) or any platform supporting
  Next.js edge/serverless runtimes
- **Node Version**: LTS (>=18)
- New dependencies MUST be justified; prefer built-in Next.js
  features and shadcn/ui over third-party alternatives.
- All dependencies MUST be pinned to exact versions in
  `package.json` to ensure reproducible builds.

## Development Workflow

- All feature work MUST happen on feature branches and merge via
  pull request. Direct commits to `main` are prohibited.
- Every PR MUST include a description linking to the relevant spec
  or task ID.
- Code MUST pass linting (`eslint`) and type checking (`tsc --noEmit`)
  before merge. No lint-disable comments without justification.
- Commits MUST follow Conventional Commits format
  (`feat:`, `fix:`, `docs:`, `chore:`, etc.).
- File and folder naming MUST use kebab-case. Component files MUST
  match their default export name.

## Governance

- This constitution supersedes all other development practices for
  the Pagellix Studio project. Conflicts MUST be resolved in favor
  of the constitution.
- Amendments require: (1) a written proposal documenting the change
  and rationale, (2) review and approval, (3) a migration plan for
  existing code if the change is backward-incompatible.
- All PRs and code reviews MUST verify compliance with these
  principles. Non-compliance MUST be flagged and resolved before
  merge.
- Versioning follows semantic versioning: MAJOR for principle
  removals/redefinitions, MINOR for additions/expansions, PATCH
  for clarifications.

**Version**: 1.1.0 | **Ratified**: 2026-03-06 | **Last Amended**: 2026-03-06
