# pagellix Development Guidelines

Auto-generated from all feature plans. Last updated: 2026-03-06

## Active Technologies

- TypeScript 5.x (strict mode) on Node.js >= 18 LTS
- Next.js (latest stable, App Router), Tailwind CSS, shadcn/ui
- Resend (email), next-themes, Zod, Lucide React
- Static JSON data files + Medium RSS (ISR)

## Project Structure

```text
app/                    # Next.js App Router routes
components/             # React components (ui/, sections/, layout/)
data/                   # Static JSON content files
lib/                    # Utilities, types, schemas
public/                 # Static assets (images, OG)
```

## Commands

npm run dev; npm run build; npm run lint

## Code Style

- TypeScript strict mode, no `any`
- All text in French with proper diacritics
- kebab-case files, shadcn/ui components, Tailwind tokens only
- Conventional Commits (feat:, fix:, docs:, chore:)

## Recent Changes

- 001-landing-page: Landing page with Hero, Services, Portfolio, Articles (Medium), Contact (Resend), dark/light mode, SEO + JSON-LD

<!-- MANUAL ADDITIONS START -->
<!-- MANUAL ADDITIONS END -->
