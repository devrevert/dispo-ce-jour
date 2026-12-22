# AGENTS.md — DispoceJour.fr

## Aperçu du projet
Application web **DispoceJour.fr** construite avec **Next.js (App Router)**, **TypeScript** et **PostgreSQL**, issue de l'intégration de `Dispocejour.html`.

## Architecture
- `src/app/` : routes App Router (`layout.tsx`, `page.tsx`, `globals.css`, `api/health/route.ts`)
- `src/components/layout/` : composants structurels (`Header.tsx`, `Footer.tsx`)
- `src/lib/` : accès base de données (`db.ts`) et utilitaires (`utils.ts`)
- `src/types/database.ts` : types TypeScript correspondant au schéma SQL
- `database/migrations/001_init_schema.sql` : schéma relationnel initial (MCD matériel électrique, éclairage, lampes, ampoules, fournisseurs, marques, promotions, lots)
- `public/images/` : visuels extraits (`i1.jpg` à `i13.jpg`)

## Commandes utiles
- `npm install` : installer les dépendances
- `npm run dev` : démarrer le serveur de développement
- `npm run lint` : vérifier la qualité du code
- `npm run build` : compiler pour la production

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
