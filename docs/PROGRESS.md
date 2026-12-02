# Photographie produit — revue des 76 fiches

Date : 2 décembre 2026. Travail local uniquement. Aucun commit, push ni déploiement.

## Revue

Les 76 produits de `data/products.json` ont été revus un par un. Vingt ont une photographie. Cinquante-six restent sur « Photo non disponible ».

Une nouvelle photographie a été téléchargée : `public/images/products/baico-cpd-25-60-180.jpg`. La plaque lit `CPD25-60-180`. C'est l'unique photographie de modèle exact. Les dix-neuf autres fiches illustrées gardent un visuel de série, dont les deux photos d'archive NeyaFluid et les onze visuels fabricant déjà en place.

Fichiers dans `public/images/products/` : 14. Tous sont référencés. Aucun doublon de fichier, aucun fichier orphelin. Les chemins répondent, y compris la nouvelle image.

## Sans photographie, et pourquoi

- Baico CPD 25-60-130 : la seule plaque lisible est celle du 25-60-180, ou celle du 25-40 sur le site Baico.
- Baico CPD 32-80 : pas de photo de ce diamètre.
- Baico SCPS, quatre BBG et trois BT : absents du site actuel. Les catalogues généraux sont des liens Drive qui n'ont pas renvoyé de fichier.
- Imera pressostat : le visuel officiel est marqué Aquasystem. Raccord 5 voies : aucun visuel nommé.
- 33 raccords Niron : icônes d'environ 155 px, photo de groupe électrosoudable, ou raccords PP-RCT gris. Autre famille que les pièces bleu ciel.
- Ferco bande et coude Ø16 : photos présentes dans le catalogue 2023, mais trop petites et pixellisées. Agrafe : dessin, pas une photo.
- Drenex WQV, STCMOST Steambath, thermoplongeur Reco, deux fluides Astral Chemical : aucune photo fiable. Les homonymes trouvés sont d'autres produits.
- Meubles Nüva, Neyo, Luméa : visuels seulement dans les tarifs commerciaux, non extraits.

Le détail des URL, des types de visuel et des écarts est dans `docs/IMAGE_SOURCES.md`.

## Sources et réutilisation

Fabricants et distributeurs utilisés : Kodsan, Imera, Baico, NUPI / Niron, Ferco, Hidraulicart pour le CPD 25-60-180, et l'archive NeyaFluid pour Ünmak et Drafex. Les mentions ordinaires de droits d'auteur ne bloquent pas ces visuels promotionnels. Un modèle imprimé contradictoire, une autre marque, un filigrane, un dessin ou une image trop petite restent exclus.

## Validation

`npm run typecheck`, `npm run lint` et `npm run build` réussissent. Le build produit 94 pages. Contrôle visuel : la fiche CPD 25-60-180 affiche la photo et « Source : Baico », sans la légende de série, y compris en largeur mobile. La fiche CPD 25-60-130 reste sur « Photo non disponible ». La légende de série Kodsan et celle de Drafex, sans ligne de source, sont inchangées.

## Reste à faire

Trouver une photographie nette pour les 56 fiches encore vides, en particulier les catalogues Baico qui n'ont pas pu être ouverts et des photos Niron bleu ciel de taille suffisante. Rien n'est publié sur GitHub tant que ce n'est pas demandé.
