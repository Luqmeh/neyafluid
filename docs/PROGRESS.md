# Refonte visuelle 2.0 — décembre 2026

La présentation a été reconstruite. Les URL, les 76 articles, les photographies vérifiées, les légendes, WhatsApp, le français et le référencement sont inchangés. Rien n'a été commité ni déployé.

## Accueil

Héros plein écran marine, sous l'en-tête clair qui porte le logo. Typographie NEYA / FLUID très grande, filets techniques, trait orange, photographie Ünmak masquée, légende de série visible. Les quatre secteurs sont des panneaux distincts : photo Ünmak, photo exacte Baico CPD 25-60-180, tubes Niron, et pour la salle de bain une composition graphique explicitement non photographique. Un sélecteur fait défiler quatre articles en image. Le mur de marques n'affiche que les logos NeyaFluid, Ünmak et Ferco.

## Reste du site

Solutions reprend les mêmes panneaux. Catalogue, fiches, marques, à propos et contact utilisent la même typographie éditoriale, le fond chaud et les blocs marine. Les cartes produit sont plus hautes. Le formulaire prépare toujours WhatsApp et n'envoie rien.

## Mouvement

`motion` 15.0.1. Entrées décalées, défilement léger de la photo au-dessus de 1024 px, trait qui se trace, changement d'article par translation, survols de cartes. Sous `prefers-reduced-motion`, les transformations et le trait animé s'arrêtent, le sélecteur ne défile plus seul, et l'opacité n'est pas animée.

## Validation

- TypeScript, ESLint et build de production : réussis, 108 pages.
- Chromium : légende de série, mention graphique, avancement des articles, menu mobile, aucun défilement horizontal à 390 px, titre immobile si le mouvement est réduit.
- Firefox aux largeurs 390, 768, 1024 et 1440 pour l'accueil, et aux largeurs utiles pour solutions, catalogue, fiches, marques et contact.
- La fiche exacte Baico n'a pas la légende de série. Elle indique « Source : Baico ».

## Limites

56 articles restent sans photographie. La recherche n'est pas dans l'URL. En local, l'adresse canonique retombe sur `http://localhost:3000`.
