# Refonte éditoriale — décembre 2026

La présentation a été reconstruite à partir d'une page blanche, dans l'esprit de Casa Momo : ivoire, crème, encre, beaucoup d'air, photographie et typographie. Le contenu, les URL, les 76 articles, les photos vérifiées et le devis WhatsApp sont inchangés. Rien n'a été commité ni déployé.

## Système visuel

Fond ivoire `#f6f1ea`, surfaces crème `#efe6da`, texte `#221e1a`, filets `#e4dbd0`. Le bleu et l'orange de l'identité ne remplissent plus les sections. Le logo officiel reste sur fond clair, dans ses couleurs d'origine. Les titres sont en Cormorant Garamond, le texte en Manrope. Les boutons sont encre ou filet. Les photos sont sur fond crème, avec un léger agrandissement au survol.

## Accueil

1. Héros : « Industriel & Bâtiment », introduction, catalogue, devis, chaudière Ünmak avec légende de série.
2. Quatre secteurs. Chauffage, pompage et réseaux ont une photo vérifiée. La salle de bain indique qu'aucune photographie n'est publiée.
3. Quatre articles en grand : Kodsan double serpentin, Drafex, pressomat Imera, Ferco Spider. Fiche et devis WhatsApp.
4. Présentation de NeyaFluid à Casablanca, avec le vase Imera et sa légende.
5. Démarche 01, 02, 03 : sélection, consultation par métier, devis. Sans garantie inventée.
6. Galerie de cinq autres visuels vérifiés, chacun une seule fois, avec légende de série et source lorsqu'elle existe.
7. Marques dont le logo est réel : NeyaFluid, Ünmak, Ferco.
8. Demande de devis, téléphone, WhatsApp, formulaire inchangé.
9. Pied de page court : logo, navigation, quatre secteurs, adresse de Bernoussi, téléphone, WhatsApp.

## Pages

Solutions, catalogue, familles, fiches, marques, à propos, contact et page 404 partagent la même composition. Le catalogue garde les 76 articles, la recherche, les filtres famille et marque. Les fiches montrent la photo en grand, le fabricant, le nom, la légende de série seulement si la photo est de série, la source si elle existe, et le devis. Aucun prix. Les marques sans logo restent typographiques.

## Composants

En-tête, menu mobile, pied de page, cartes produit, explorateur du catalogue, formulaire, introductions de page, photos éditoriales et mur de marques. Les anciens blocs marine, le mot scindé, le trait orange et le défilement automatique ont été retirés.

## Mouvement

`motion` 15.0.1, déjà présent. Entrées courtes en translation, menu, survol d'image à 1,03. Pas de parallaxe, pas de boucle. `MotionConfig` suit `prefers-reduced-motion` : les translations sont alors immédiates, et les transitions CSS s'arrêtent.

## Dépendances

Aucune dépendance ajoutée. Next.js, TypeScript, Tailwind et `motion` restent ceux du projet.

## Publication

Commit `282a01ad1c0bbe639e562a74d4331b6dfe483343` — « Rebuild NeyaFluid with editorial Casa Momo-inspired design ». Poussé sur `origin main` sans réécriture de l'historique. Pas de déploiement manuel ni de changement DNS.

## Vérification

- TypeScript, ESLint et build de production : réussis, 108 pages, avant la publication.
- Chromium à 390, 768, 1024 et 1440 : pas de défilement horizontal.
- Menu mobile : ouverture, Échap, navigation, fermeture.
- Recherche : « baico » 19, famille circulateurs 11, effacement 76, état vide.
- Fiche exacte Baico CPD 25-60-180 : pas de légende de série, « Source : Baico ».
- Fiche Ünmak : « Visuel de série, sans modèle lisible sur la photo. »
- Formulaire vide : erreurs. Formulaire complet : lien `https://wa.me/212661641260`.
- Titre de l'accueil visible immédiatement si le mouvement est réduit.

## Limites

56 articles restent sans photographie. La salle de bain n'a pas d'image publiée. La recherche n'est pas dans l'URL. En local, l'adresse canonique retombe sur `http://localhost:3000`.
