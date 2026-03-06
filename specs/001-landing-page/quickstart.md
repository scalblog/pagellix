# Quickstart: Pagellix Studio Landing Page

## Prérequis

- Node.js >= 18 LTS
- npm
- Clé API Resend (inscription gratuite sur resend.com)

## Installation

```bash
# Cloner et accéder au projet
git clone <repo-url>
cd pagellix

# Installer les dépendances
npm install

# Copier le fichier d'environnement
cp .env.example .env.local
```

## Configuration

Éditer `.env.local` avec vos valeurs :

```env
RESEND_API_KEY=re_xxxxxxxxxxxx
CONTACT_EMAIL=votre@email.com
```

## Lancement

```bash
# Serveur de développement
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000)

## Structure du projet

```text
app/                    # Routes Next.js (App Router)
├── page.tsx            # Page d'accueil (landing page)
├── mentions-legales/   # Page mentions légales
└── actions/            # Server actions (formulaire de contact)

components/
├── ui/                 # Composants shadcn/ui
├── sections/           # Sections de la landing page
└── layout/             # Navbar et footer

data/                   # Données statiques (JSON)
lib/                    # Utilitaires (types, schémas, Medium RSS)
```

## Personnalisation du contenu

Modifier les fichiers JSON dans `data/` :

- `profile.json` — Informations du studio
- `services.json` — Services proposés
- `projects.json` — Projets du portfolio

## Déploiement

```bash
# Build de production
npm run build

# Déploiement sur Vercel (recommandé)
npx vercel --prod
```

S'assurer que les variables d'environnement sont configurées sur Vercel.

## Vérification

- [ ] Page d'accueil chargée avec toutes les sections
- [ ] Basculement thème sombre/clair fonctionnel
- [ ] Formulaire de contact envoie un email
- [ ] Articles Medium affichés (3 cartes + "Lire + d'articles")
- [ ] Score Lighthouse 90+ (Performance, Accessibilité, SEO)
- [ ] JSON-LD validé via Google Rich Results Test
