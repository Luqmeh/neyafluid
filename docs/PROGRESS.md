# Avancement

Date : 2 décembre 2026.

Phase 4 : contrôles finaux et préparation du lancement. Les données catalogue, les documents sources et le logo d'origine sont inchangés. Aucune caractéristique technique ni aucun montant n'est publié. Le site n'a pas été déployé.

## Réalisé

- Contrôle des pages d'accueil, catalogue, familles, fiches et contact en 390, 768, 1024 et 1440 px. Pas de défilement horizontal.
- Le menu desktop commence à 1024 px. En dessous, le menu mobile reste utilisable, se ferme avec Échap et rend le focus au bouton.
- Les familles de l'accueil ouvrent leur page catalogue. Le devis écrit ouvre `/contact`.
- Le formulaire refuse les champs incomplets, associe chaque erreur à son champ, et ouvre WhatsApp avec le texte saisi. Rien n'est présenté comme déjà envoyé.
- Titres français avec le modèle « page — NeyaFluid », descriptions, canoniques, Open Graph `fr_MA`, image de partage sur fond clair, favicon repris du symbole du logo, `sitemap.xml` (87 URL) et `robots.txt`.
- Page 404 en français, non indexée, avec retour à l'accueil et au catalogue.

## Fichiers changés

- `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/globals.css`
- `src/app/not-found.tsx`, `src/app/sitemap.ts`, `src/app/robots.ts`, `src/app/opengraph-image.tsx`
- `src/app/icon.png`, `src/app/apple-icon.png`
- `src/app/contact/page.tsx`, `src/app/nos-produits/page.tsx`
- `src/app/nos-produits/[category]/page.tsx`, `src/app/nos-produits/[category]/[product]/page.tsx`
- `src/components/layout/Header.tsx`, `src/components/layout/Footer.tsx`
- `src/components/home/Hero.tsx`, `About.tsx`, `Brands.tsx`, `Categories.tsx`, `ContactCta.tsx`
- `src/components/catalogue/FamilyGrid.tsx`, `ProductCard.tsx`
- `src/components/quote/QuotationForm.tsx`, `src/lib/site.ts`, `.gitignore`
- `docs/PROGRESS.md`

SHA-256 inchangé : produits `e65ad625112a8e23d815955ee2c26fac7a50a6c59d9c373e5d8f3b118bf87568`, marques `8e9cea845d63567fc15836ac60f8aa8d73a68187cf3cd8d3a8b963c05adea916`, logo `c8739ce7f86a7e7902a9e783bc777c3f6f541a109d2aac4c70d585f7a4b9ebc2`.

Aucune dépendance ajoutée.

## Validation

- `tsc --noEmit` : réussi.
- `eslint src` : réussi.
- `next build` : réussi. 94 pages statiques, dont `/`, `/contact`, `/nos-produits`, 8 familles, 76 fiches, sitemap, robots, icônes et image Open Graph.
- Le port 3000 est occupé. La prévisualisation a tourné sur le port 3001, puis a été arrêtée.
- Contrôles : fiche ÜEK sans puissance ; circulateur BBG sans les watts du JSON ; message WhatsApp complet ; page inconnue en 404 ; pas de prix ni d'e-mail public.

## Points ouverts

- 31 fiches restent sans caractéristiques publiques. Les tableaux techniques ne sont pas affichés.
- 63 articles n'ont pas de photo. Les meubles n'ont de visuel que dans le PDF.
- Les deux e-mails ne sont pas départagés et ne sont pas publiés.
- « Nos marques » et « À propos » restent des ancres de l'accueil.
- Sans `NEXT_PUBLIC_SITE_URL`, les canoniques locales pointent vers `http://localhost:3000`.

## Déploiement Vercel

Ne pas lancer le déploiement tant qu'il n'est pas approuvé explicitement.

1. Importer le dossier du projet. Le framework détecté est Next.js. La racine est le dossier qui contient `package.json`.
2. Laisser les commandes par défaut : installation `npm install`, build `next build`. Node.js 20 ou plus récent.
3. Aucune variable n'est obligatoire pour afficher le site, le téléphone ou WhatsApp.
4. Avant la mise en production avec un nom de domaine, définir `NEXT_PUBLIC_SITE_URL` sur l'adresse publique, par exemple `https://exemple.ma`, sans barre finale. Elle sert aux URL canoniques, à l'Open Graph, au sitemap et au robots.txt. Sur Vercel, si elle est absente, la construction utilise `VERCEL_PROJECT_PRODUCTION_URL`, puis `VERCEL_URL`.
5. Ne pas ajouter de base de données, de service d'e-mail ni de secret. Il n'y a pas de fichier `.env` à fournir.

Prévisualisation locale, le port 3000 étant déjà pris :

```bash
export PATH="/home/luq/.local/node-v24.23.0-linux-x64/bin:$PATH"
cd /srv/wd-nas/projects/neyafluid
npx next start -p 3001
```
