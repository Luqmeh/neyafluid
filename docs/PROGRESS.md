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
