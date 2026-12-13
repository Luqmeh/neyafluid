# Accueil hydraulique — décembre 2026

La page `/` est un schéma illustratif d'installation. Le catalogue reste sur `/nos-produits`. Rien n'a été déployé.

## Schéma

Sept repères : chaudière électrique, ballon ECS, ballon tampon, vase d'expansion, circulateur, pompe de relevage, réseau PPR. Les meubles de salle de bain restent dans la navigation et le catalogue, hors du dessin.

Le tracé relie ces familles. Il ne décrit pas une installation essayée et ne garantit aucune compatibilité. Le panneau n'affiche que le nom de famille du catalogue, le rôle du repère, le nombre d'articles calculé, et les marques réellement présentes. Pas de puissance, de pression, de température, de stock, de prix, de certification ni de document inventé.

Les boutons de famille, les repères du dessin et le retour « Installation complète » restent synchronisés. « Schéma » et « Technique » changent le rendu. Éco, Nominal et Pointe ne changent que la vitesse du dessin.

Sur téléphone, le schéma est une colonne. À partir de 768 px, il est en largeur.

## Sous le schéma

Présentation, quatre domaines (lien vers `/solutions`), fabricants du catalogue sans NeyaFluid, approche, contact. Logos uniquement pour Ünmak et Ferco. Téléphone `tel:+212661641260`, WhatsApp `https://wa.me/212661641260`. Le devis d'une famille ouvre le message WhatsApp existant.

## Vérification

TypeScript, ESLint et build : réussis, 108 pages.

Chromium à 390, 768, 1024 et 1440 : pas de défilement horizontal.

- Sept repères : le panneau, le lien de famille et le devis WhatsApp suivent la sélection. Les autres repères s'estompent.
- Six familles : les deux ballons s'allument ensemble pour « Ballons et préparateurs ECS ».
- Éco 9 s, Nominal 4,6 s, Pointe 2,3 s.
- Mouvement réduit : tuyaux tracés, particules arrêtées, opacité des sections à 1.
- Menu mobile vers L'entreprise.
- `/nos-produits` : 76 articles, 19 détourages, 56 sans photo.
- Fiche Baico CPD 25-60-180 : pas de légende de série, « Source : Baico », image détourée.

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
