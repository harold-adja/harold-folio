# HAROLD ADJA — Portfolio (React + Vite)

## Lancer en local
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # génère /dist
```

## Modifier tes informations
Tout est dans `src/data/site.js` :
- `whatsapp` : ton numéro au format international sans « + » (ex. 229XXXXXXXXXX). Vide = bouton masqué.
- `linkedin` : l'URL de ton profil. Vide = lien masqué.
- `PROJECTS` : liens, captures et technologies (`tags`, à remplir uniquement si vérifiées).
- `ACCENTS` : les couleurs proposées par le bouton palette du header.

Les textes FR / EN sont dans `src/i18n/translations.js`.

## Captures des projets
Dans `public/projects/` (1600×1000 px, WebP). Déjà présentes : `salon-eclat.webp`, `la-braise-dor.webp`.
À ajouter : `roosevelt-house.webp`, `ocd-live.webp`, `suivi-vols.webp`.
Sans image, la carte affiche les initiales du projet.

## Landing pages
`public/landing-salon/` et `public/landing-restaurant/` sont déjà incluses : elles restent en ligne aux mêmes adresses.

## Déploiement sur Render
1. Mettre le projet sur GitHub (sans `node_modules` ni `dist`).
2. Sur render.com : **New → Static Site**, choisir le dépôt.
3. Build command : `npm ci && npm run build` — Publish directory : `dist`.
   (Ou **New → Blueprint** : Render lit directement `render.yaml`.)
4. L'adresse obtenue (ex. `https://harold-folio.onrender.com`) doit être reportée dans
   `src/data/site.js` (SITE.url), `index.html` (canonical, og:url), `public/sitemap.xml` et `public/robots.txt`.

Le formulaire de contact passe par **FormSubmit** (formsubmit.co) : les messages arrivent
directement sur adjaharoldgael@gmail.com. Au tout premier envoi, FormSubmit envoie un mail
d'activation : cliquer une fois sur le lien, ensuite tout arrive normalement.
