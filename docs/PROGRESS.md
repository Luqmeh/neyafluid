# Site animé — décembre 2026

Refonte visuelle publiée sur la branche `main`. Les URL, les données, les 14 photographies, les légendes, le formulaire WhatsApp et les faits de l'entreprise sont inchangés. Pas de déploiement manuel ni de changement DNS.

## Réalisation

Une seule langue visuelle sur l'accueil, les solutions, le catalogue, les familles, les fiches, les marques, l'à-propos et le contact. Marine, blanc, gris, orange retenu. Le héros montre la photographie de série Ünmak avec sa légende. Le logo reste sur fond clair.

Dépendance ajoutée : `motion` 15.0.1. `MotionConfig` suit `prefers-reduced-motion`. Les déplacements utilisent des transformations, que Motion coupe dans ce mode. L'opacité n'est pas animée. Le fondu de fond, le défilement de la photo, le survol des cartes et les boutons sont en CSS, eux aussi coupés dans ce mode. Le catalogue ne baisse son opacité que si le mouvement est autorisé, sans remonter les cartes.

## Validation

- `npm run typecheck`, `npm run lint` et `npm run build` : réussis. 108 pages statiques.
- Chromium headless, après le build : recherche « baico » (19), recherche vide, effacement, famille circulateurs (11), marque combinée, recherche mobile « kodsan » (4, 538 ms).
- Menu mobile : ouverture, Échap, navigation vers le catalogue, fermeture.
- Formulaire : erreurs si vide ; message WhatsApp `https://wa.me/212661641260` avec le texte saisi. Le formulaire n'envoie rien.
- Fiche Ünmak : image de série et légende. Fiche Baico CPD 25-60-180 : photo exacte, source Baico, sans légende de série. Fiche Drenex : « Photo non disponible ».
- Ces URL répondent 200, ainsi que `/sitemap.xml` (101 adresses) et `/robots.txt`.
- Mouvement réduit : titre opaque, transformation nulle, menu immédiatement visible, fond du héros immobile.
- Catalogue mobile chargé en 901 ms. Défilement de l'accueil en 511 ms.

## Hors du commit

Documents confidentiels, archives, PDF commerciaux, classeur de validation, e-mails non publiés, `.env`, `node_modules` et `.next` restent ignorés.

## Limites

56 articles n'ont toujours pas de photographie. La recherche n'est pas dans l'URL. En local, l'URL canonique retombe sur `http://localhost:3000` tant que `NEXT_PUBLIC_SITE_URL` n'est pas défini.
