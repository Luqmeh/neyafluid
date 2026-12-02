# Avancement

Date : 2 décembre 2026.

Photographie produit. Les originaux de `assets/source/`, les PDF commerciaux, les documents confidentiels et les caractéristiques de `data/products.json` sont inchangés. Aucun montant n'est publié. Le site n'a pas été déployé.

## Inventaire

L'archive `assets/source/BANK OF PICTURE` contient 65 fichiers. 11 sont des logos de fabricants et ne servent pas de photo produit. Les 54 images produit restantes ont été examinées par fichier et par contenu.

Deux photos sont fiables comme visuels de série, pas comme modèle exact :

- `CHAUFFAGE/CHAUDIERE ELECTRIQUE UNMAK.jpg` : chaudière murale Ünmak, badge lisible, puissance non lisible. Copiée vers `public/images/products/chaudiere-electrique-unmak-serie.jpg`. Affichée pour la série ÜEK avec la légende existante.
- `POMPES/POMPE RELEVAGE BAICO- DRAFEX.jpg` : pompe submersible, aucun modèle lisible. Copiée vers `public/images/products/pompe-relevage-drafex-serie.jpg`. Affichée pour les sept Drafex avec la même légende.

La légende reste « Visuel de série, sans modèle lisible sur la photo. »

## Comptes

- Produits avec une photo fiable : 8 (1 chaudière ÜEK et 7 pompes Drafex).
- Images produit non associées : 52.
- Produits restés sur « Photo non disponible » : 68.

Les 52 images non associées comprennent 5 fichiers vides (Elbi BST, Elbi BSV, pressostat Reflex JPG, Wilo TOP-S à bride, DAB NKV) et le PNG Systemair tronqué. Les autres montrent d'autres marques (Ariston, Bosch, Stiebel Eltron, Sonne Aktion, Cordivari, Reflex, Sime, Harvia, DAB, Wilo, Aquastrong, Midea, Carrier, Hitachi, Domusa, Polytropic) ou un matériel sans marque lisible (ballons bleus, plaque à plots, liège, collecteur, coffret, tube cuivre, tube PERT-AL-PERT, générateur ST-45). Aucune de ces photos n'est un article du catalogue.

## Validation

- `tsc --noEmit` : réussi.
- `eslint src` : réussi.
- `next build` : réussi. 94 pages statiques.

SHA-256 inchangé : produits `e65ad625112a8e23d815955ee2c26fac7a50a6c59d9c373e5d8f3b118bf87568`, marques `8e9cea845d63567fc15836ac60f8aa8d73a68187cf3cd8d3a8b963c05adea916`, logo `c8739ce7f86a7e7902a9e783bc777c3f6f541a109d2aac4c70d585f7a4b9ebc2`.

## Déploiement Vercel

Ne pas lancer le déploiement tant qu'il n'est pas approuvé explicitement.

1. Importer le dossier du projet. Le framework détecté est Next.js. La racine est le dossier qui contient `package.json`.
2. Laisser les commandes par défaut : installation `npm install`, build `next build`. Node.js 20 ou plus récent.
3. Aucune variable n'est obligatoire pour afficher le site, le téléphone ou WhatsApp.
4. Avant la mise en production avec un nom de domaine, définir `NEXT_PUBLIC_SITE_URL` sur l'adresse publique, par exemple `https://exemple.ma`, sans barre finale.
5. Ne pas ajouter de base de données, de service d'e-mail ni de secret.
