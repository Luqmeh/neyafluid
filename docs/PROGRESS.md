# Page d'accueil entreprise — décembre 2026

La page `/` est une page d'entreprise. Elle ne montre plus d'articles. Le catalogue reste sur `/nos-produits`. Rien n'a été commité ni déployé.

## Accueil

Huit sections : identité, présentation de NeyaFluid — Industriel & Bâtiment, quatre domaines, approche commerciale, fabricants du catalogue, appel vers le catalogue, contact, pied de page inchangé dans son rôle.

Le visuel d'ouverture et les panneaux de domaines sont des compositions graphiques. Aucune photographie de produit. Les textes restent sur les faits confirmés : fourniture à Casablanca, clientèle professionnelle au Maroc, devis sur demande. Pas d'historique, d'effectif, de certification ni de position de marché inventés.

Les fabricants affichés sont ceux du catalogue. Logos uniquement pour Ünmak et Ferco. NeyaFluid n'est pas présenté comme un fabricant de cette liste.

## Navigation

Accueil, L'entreprise, Nos activités, Nos produits, Nos marques, Contact. « Nos produits » ouvre `/nos-produits`. « Découvrir le catalogue » aussi. « Découvrir l'entreprise » ouvre `/a-propos`.

Le catalogue, les fiches, les filtres, les images détourées, les légendes et le formulaire WhatsApp n'ont pas été refaits.

## Mouvement

Entrées de section au défilement et révélation du visuel d'ouverture. Le contenu de l'ouverture est visible tout de suite. Avec `prefers-reduced-motion`, ces animations sont coupées et les sections restent opaques.

## Vérification

TypeScript, ESLint et build : réussis, 108 pages.

Chromium à 390, 768, 1024 et 1440 : pas de défilement horizontal. Aucun article, aucune photo produit, aucune carte produit sur `/`.

- « Découvrir le catalogue » ouvre `/nos-produits` : 76 articles, 19 détourages, 56 sans photo.
- Fiche Baico CPD 25-60-180 : pas de légende de série, « Source : Baico », image détourée.
- Menu mobile vers L'entreprise, navigation vers Nos activités.
- Téléphone `tel:+212661641260`, WhatsApp `https://wa.me/212661641260`.
- Mouvement réduit : animations à `none`, opacité 1.
