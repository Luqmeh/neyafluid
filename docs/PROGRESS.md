# Refonte du site

Date : 2 décembre 2026. Travail local. Aucun commit, push ni déploiement.

## Pages

Le site reprend une navigation par secteurs, un catalogue filtrable, un annuaire de marques et un parcours de devis. Les adresses produit existantes sont inchangées.

- `/` — accueil : titre NEYAFLUID — Industriel & Bâtiment, secteurs, huit familles, photographies vérifiées, marques, présentation, formulaire de devis.
- `/solutions` — quatre secteurs réels : chauffage et eau chaude, pompage, réseaux, salle de bain.
- `/nos-produits` — 76 articles, recherche, filtre par famille et par marque.
- `/nos-produits/[category]` — les huit familles, avec les familles voisines du même secteur.
- `/nos-produits/[category]/[product]` — fiche, photo ou mention compacte, légende de série conservée, devis.
- `/nos-marques` et `/nos-marques/[brand]` — marques de `data/brands.json` qui ont des articles. Logos seulement pour NeyaFluid, Ünmak et Ferco.
- `/a-propos` — faits déjà établis : activité, magasin de Bernoussi, devis sur demande.
- `/contact` — coordonnées et même formulaire WhatsApp.

La climatisation et les pompes à chaleur restent hors catalogue. Aucun prix, aucune spécification non confirmée, aucun partenariat inventé.

## Fichiers

Nouveaux : `src/app/solutions/page.tsx`, `src/app/a-propos/page.tsx`, `src/app/nos-marques/page.tsx`, `src/app/nos-marques/[brand]/page.tsx`, `src/components/catalogue/CatalogueExplorer.tsx`, `src/components/brands/BrandMark.tsx`, `src/lib/sectors.ts`.

Modifiés : accueil, catalogue, fiches, contact, en-tête, pied de page, carte produit, formulaire, `src/lib/catalogue.ts`, `src/lib/site.ts`, `src/app/globals.css`, `src/app/sitemap.ts`, page 404.

Retirés, car remplacés : `Hero`, `About`, `Brands`, `Categories`, `ContactCta`, `FamilyGrid`.

`data/products.json`, `data/brands.json`, les 14 images et `docs/IMAGE_SOURCES.md` n'ont pas été modifiés.

## Validation

`npm run typecheck`, `npm run lint` et `npm run build` réussissent. Le build produit 108 pages. Le plan du site inclut les nouvelles adresses. `robots.txt` reste en place.

Contrôle visuel à 390, 768, 1 024 et 1 440 px : accueil, solutions, catalogue, fiche avec photo, fiche sans photo, marques, à propos et contact. Pas de débordement. La légende « Visuel de série, sans modèle lisible sur la photo. » apparaît sur les visuels de série. Le CPD 25-60-180 n'a pas cette légende. Le formulaire indique toujours qu'il n'envoie rien.

## Limites

Cinquante-six articles restent sans photographie, avec une mention courte. La recherche du catalogue ne s'inscrit pas dans l'adresse. Les noms de famille longs passent à la ligne dans les cartes.

## Suite

Relire le site en local, puis publier seulement sur demande.
