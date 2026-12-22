# DispoceJour.fr

Projet Next.js (App Router + TypeScript) généré à partir de `Dispocejour.html`.

## Démarrage rapide

```bash
npm install
cp .env.example .env # optionnel si PostgreSQL est configuré
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000).

## Contenu inclus
- Intégration fidèle du thème, de la palette (`#FFC800`, `#23282C`, `#0C1012`, `#1556D6`, `#D90019`), du header sticky, du menu jaune rétractable et du hero à deux zones (`i1.jpg`–`i13.jpg` dans `public/images/`).
- Composants `Header`, `Footer`, types de base de données (`src/types/database.ts`), helper PostgreSQL (`src/lib/db.ts`) et migration initiale (`database/migrations/001_init_schema.sql`).
- Route de santé `/api/health`.
