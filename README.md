# Pagellix Studio

Site vitrine de Pagellix Studio — créateur de sites web augmentés et d'extensions navigateur pour l'automatisation.

## Stack technique

- **Framework** : Next.js 16 (App Router, TypeScript strict)
- **Styling** : Tailwind CSS v4 + shadcn/ui
- **E-mail** : Resend (server action)
- **Articles** : Medium RSS (ISR 24h)
- **Thème** : next-themes (dark/light/system)
- **SEO** : JSON-LD (`ProfessionalService`), sitemap, robots, Open Graph

## Démarrage rapide

```bash
npm install
cp .env.example .env.local
# Renseigner RESEND_API_KEY et CONTACT_EMAIL dans .env.local
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000)

## Structure

```
app/                    Routes Next.js (App Router)
├── page.tsx            Page d'accueil
├── mentions-legales/   Mentions légales
├── actions/            Server actions (contact)
├── sitemap.ts          Sitemap XML
└── robots.ts           Robots.txt

components/
├── ui/                 Composants shadcn/ui
├── sections/           Sections (hero, services, portfolio, articles, contact)
└── layout/             Navbar, footer

data/                   Données statiques (JSON)
lib/                    Types, schémas Zod, utilitaires
```

## Scripts

| Commande | Description |
|----------|-------------|
| `npm run dev` | Serveur de développement |
| `npm run build` | Build de production |
| `npm run start` | Serveur de production |
| `npm run lint` | Linting ESLint |

## Déploiement

```bash
npx vercel --prod
```

Configurer `RESEND_API_KEY` et `CONTACT_EMAIL` dans les variables d'environnement Vercel.

## Licence

Propriétaire — Tous droits réservés. Voir [LICENSE](./LICENSE).
