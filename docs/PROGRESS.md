# Identité visuelle — décembre 2026

La structure du site et l'installation hydraulique interactive sont conservées. Le thème suit le logo officiel : bleu, or, et un petit accent vert.

## Identité

Le logo a été relevé sur `assets/branding/neyafluid-logo.png`. Le lettrage est proche de `#080808`. Le bleu dominant est proche de `#0078c8`, l'or proche de `#f0a030`, et le petit accent vert proche de `#28a58b`.

Le fond des pages est un bleu très clair `#e8f3f6`. Les surfaces sont `#f7fbfc`. Le texte est bleu nuit `#102433`. Les boutons principaux et les états actifs utilisent l'or `#f0a030`, avec un texte bleu nuit. Le bleu `#0069b0` sert aux liens. Le vert reste un accent discret, notamment dans le filet sous les titres.

Les titres utilisent Fraunces. Le texte courant utilise Schibsted Grotesk. Le logo au lettrage noir reste celui des surfaces claires.

## Installation

L'installation de la page d'accueil reste le schéma animé existant. Les familles, les équipements cliquables, l'estompage, le panneau d'information, « Schéma » et « Technique » sont conservés. L'équipement sélectionné reçoit une lueur dorée, sans cadre noir. Les circuits chauds sont or, les circuits froids bleu clair, pour rester lisibles sur le fond bleu nuit du schéma.

La page actuelle n'affiche pas de réglage de vitesse du dessin. Aucun réglage Éco, Nominal ou Pointe n'a été rétabli.

Le catalogue, les URL, la recherche, les filtres, les photos, les mentions de série et le devis WhatsApp sont inchangés. Aucune caractéristique, aucun prix, aucun stock ni aucune promesse de livraison n'a été ajouté.

## Production

`main` reste la branche de développement. La réécriture de production dans `next.config.ts` reste limitée à `VERCEL_ENV === "production"`. `neyafluid.com` et `www.neyafluid.com` doivent continuer à servir `neyafluid-v2.html`. La branche `production` n'est pas modifiée.

## Vérification

TypeScript, ESLint et build : réussis, 108 pages.

Chromium à 390, 768, 1024 et 1440 : pas de défilement horizontal sur l'accueil, le catalogue, l'entreprise, les activités, les marques, le contact et une fiche produit.

- Clic sur la chaudière : le panneau affiche « Chaudières électriques ».
- Clic sur le circulateur : le panneau affiche « Pompes et circulateurs ». L'équipement sélectionné n'a pas de contour noir.
- « Technique » passe le dessin en traits.
- Mouvement réduit : l'animation des tuyaux s'arrête.
- `/nos-produits` : 76 articles. La recherche « Baico » renvoie 19 articles.
- À 1024 px, la navigation de l'accueil passe par le menu, et le bouton de devis reste entièrement visible.

## Images de l'archive — 13 décembre 2026

Archive `catalogue_images_complet.tar.gz` laissée intacte. Contenu inspecté après extraction temporaire : 65 fichiers image, 7 dossiers, plus `README.md`, `image-mapping.csv` et `catalogue-images-produits-verifie.md`.

Dossiers : `ballon` (15), `chaudiere` (4), `chauffage` (10), `climatisation` (4), `logos` (11), `pompe-a-chaleur` (4), `pompes` (17).

Le catalogue compte 76 articles. Vingt ont déjà une photo : 19 via les détourages de `src/lib/product-images.ts`, plus la plaque Ferco Spider. Cinquante-six restent sans photo. Les catégories `climatisation` et `pompes-a-chaleur` n'ont aucun article.

Aucune photo de l'archive n'a été ajoutée au site. Les fichiers montrent d'autres marques que celles du catalogue (Cordivari, Elbi, Ariston, Bosch, Sonne Aktion, Reflex, Sime, DAB, Wilo, Aquastrong, Midea, Carrier, Systemair, Domusa, Hitachi, Polytropic, Harvia, Lowara, Comap), ou un produit Ünmak qui n'existe pas dans les articles (ballon, ballon tampon, chaudière biomasse). Les logos ne sont pas des photos d'articles. Le logo Ferco est déjà publié ; le fichier `logos/logo-ferro.webp` est ce logo, mal nommé.

### À revoir à la main

- `chauffage/chaudiere-electrique-unmak.jpg` — badge Ünmak lisible, modèle ÜEK non lisible, cadre 1920×890. La chaudière ÜEK garde son détourage carré.
- `pompes/pompe-relevage-baico-drafex.jpg` — pompe submersible, marque et modèle illisibles. Les Drafex gardent le visuel de série déjà en place.
- `chauffage/plaque-isolante.jpg` et `plaque-isolante-2.jpg` — dalles à plots, marque illisible. Pas d'attribution à Ferco Spider.
- `chauffage/generateur-vapeur-steam.jpg` — générateur étiqueté ST-45, pas STCMOST Steambath.

### Fichiers inutilisables tels quels

- `pompes/pompe-verticale-multistage.jpg` — pose d'un clip, pas une pompe.
- `logos/logo-domusa.jpg` — chaudière Domusa rangée avec les logos.
- `ballon/pressomat-reflex.jpg` et `pressomat-reflex.png` — deux visuels Reflex du même type de vase. Le catalogue n'a que des vases Imera.

Les 56 articles sans photo gardent « Photo non disponible ». Identifiants, URL, marques, variantes, recherche et devis inchangés. Aucun fichier de code ni image publique modifié.
