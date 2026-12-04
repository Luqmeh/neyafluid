# Interface catalogue B2B — décembre 2026

Nouvelle interface, indépendante des directions précédentes. Fond gris clair, coque blanche arrondie, navigation compacte, titres sans-serif, filtres à gauche et grille de produits. Rien n'a été commité ni déployé.

## Système

Blanc, gris `#e8ebf0` et `#f3f5f8`, texte `#1c2128`, filets fins, coins arrondis, ombre légère. Bleu du logo `#0078c8` pour les liens et le bouton de devis. Typographie Inter. Le logo officiel reste inchangé.

## Catalogue

Page Produits : titre, court texte, puis « Tous les produits ». À partir de 1024 px, colonne de filtres fixe (marque et famille) et trois colonnes de cartes. À 768 et 390 px, deux colonnes et un tiroir Filtres. Recherche, tri, bascule grille/liste, effacement des filtres. Chaque carte a une zone d'image carrée, la marque, le nom, la description fiable, « Voir le produit » et « Demander un devis ». Sans photo : « Photo non disponible ».

## Reste du site

Accueil avec recherche, quatre secteurs, articles en vue, fabricants, présentation et devis. Solutions, familles, fiches, marques, à propos et contact utilisent la même coque. La fiche montre l'image, la marque, la famille, la description confirmée, le devis WhatsApp et trois articles de la même famille.

## Données conservées

76 articles, huit familles, URL existantes, légende de série exacte, crédit photo, formulaire WhatsApp `wa.me/212661641260`, SEO, canoniques, sitemap et robots. Aucun prix ajouté.

## Publication

Commit `d5ab9d2a509be92c386e404069722223503ddfff` — « Rebuild NeyaFluid B2B product catalogue ». Poussé sur `origin main` sans réécriture de l'historique. Pas de déploiement manuel ni de changement DNS.

## Vérification

- TypeScript, ESLint et build : réussis, 108 pages.
- Chromium à 390, 768, 1024 et 1440 : pas de défilement horizontal.
- Recherche « baico » : 19. Famille circulateurs en plus : 11. Effacement : 76.
- Fiche exacte Baico : pas de légende de série, « Source : Baico ».
- Fiche Ünmak : « Visuel de série, sans modèle lisible sur la photo. »
- Menu mobile, tiroir de filtres et formulaire WhatsApp vérifiés.

## Limites

56 articles restent sans photographie. La salle de bain n'a pas d'image publiée. La page catalogue lit `?q=` et se rend à la demande. En local, l'adresse canonique retombe sur `http://localhost:3000`.
