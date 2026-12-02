# Audit des documents

Date : 2 décembre 2026. Les PDF d'origine n'ont pas été modifiés et ne sont pas recopiés hors de `assets/source/company-documents/`.

## Documents lus

| Fichier | Pages | Rôle |
| --- | ---: | --- |
| `TARIF NF HEAT.pdf` | 15 | Tarif chauffage 2027 le plus complet. Auteur indiqué : NEYAFLUID. |
| `TARIF NF 27 MSJ.pdf` | 5 | Version courte qui recouvre les chaudières, les ballons Kodsan, une partie des circulateurs et les Drafex. |
| `Tarif_Revendeur_PPR_NIRON_Compact.pdf` | 7 | Tubes et raccords Niron, plus la fiche technique PN 20. |
| `Cayalogue Neyafluid 25-25cm ok.pdf` | 14 | Catalogue salle de bain 2025 : Nüva, Neyo, Luméa. Le nom de fichier garde la graphie « Cayalogue ». |

`TARIF NF HEAT.pdf` et le PDF Niron sont chiffrés en AES-256 avec copie restreinte. Poppler a quand même pu en extraire le texte. 7-Zip n'a pas été utilisé. Aucun mot de passe n'a été ajouté.

Le catalogue salle de bain est un fichier InDesign, surtout composé d'images. Le texte extrait couvre les noms, les finitions, les références et les cotes.

## Ce qui a été retenu

Pour chaque article trouvé : nom, catégorie, marque, modèle ou référence, caractéristiques chiffrées, description, finitions ou variantes, et pages d'origine.

Le détail est dans `data/products.json`. Le résumé lisible est dans `docs/PRODUCT_CATALOGUE.md`.

## Ce qui a été écarté

Les quatre documents contiennent des montants : prix revendeur, prix HT, prix nets et quantités liées à des colonnes de prix. Rien de tout cela n'est dans le JSON, les Markdown, ni `public/`.

Une recherche sur `data/` ne trouve ni « prix », ni « DH », ni symbole monétaire.

Les quantités par emballage des raccords Niron ont été gardées quand la colonne était lisible. Ce ne sont pas des montants. Elles ont été omises pour les raccords filetés, dont l'alignement des colonnes est trop fragile.

## Écarts entre les deux tarifs chauffage

Le document de 15 pages sert de base. Le document de 5 pages est cité en seconde source. Écarts relevés, sans trancher :

- La liste courte ne contient pas la chaudière 18 kW, alors que les deux tableaux techniques ont le ÜEK-18.
- La liste courte écrit un circulateur CPD 32/60/180. Le tableau technique et le tarif long indiquent CPD 32-80.
- Le tarif long ajoute le SCPS 25-60-180, le BBG 50-16, la série BT, Grincor, Drenex, la vapeur, les résistances, le plancher Ferco et les liquides.
- Le document court écrit « DRAFEX 1 32-14 » là où le tarif long écrit « DRAFEX 32-14 ».
- Les deux listes commerciales disent 1,55 kW pour le Drafex 40-15. Le tableau technique dit P2 = 1,5 kW.
- Pour le BBG 32-10, le document court indique un DN « 50 à 32 » et le tarif long un DN 32.

## Images

Les photos autonomes de `assets/source/BANK OF PICTURE/` ont été comparées aux visuels des PDF. Une photo d'archive a été préférée à une capture de page.

Deux rapprochements seulement :

- `CHAUFFAGE/CHAUDIERE ELECTRIQUE UNMAK.jpg` pour la série ÜEK. Autre cliché que celui du PDF.
- `POMPES/POMPE RELEVAGE BAICO- DRAFEX.jpg` pour la série Drafex. Même type d'appareil, autre fichier, modèle illisible.

`GENERATEUR A VAPEUR STEAM.jpg` et les deux `PLAQUE ISOLANTE` restent ambigus. Les ballons Ünmak et les vases Reflex ne correspondent pas aux marques Kodsan et Imera des tarifs.

Le reste de l'archive (DAB, Wilo, Ariston, Midea, pompes à chaleur, climatisation, outil de carrelage, fichiers vides) n'est pas décrit par ces quatre PDF. Ces images n'ont pas été transformées en fiches : cela aurait inventé des caractéristiques.

Les meubles n'ont de photos que dans le catalogue PDF. Ces pages n'ont pas été extraites vers `public/`.

## Logo

Le logo NeyaFluid a été extrait du bandeau, pas d'un logo fabricant. Voir `docs/COMPANY_BRANDING.md`.

## Limites

- Pas de charte graphique séparée. Les couleurs notées sont des moyennes du dessin extrait.
- Les cotes des meubles n'ont pas d'unité.
- Plusieurs cellules de tableaux PPR sont des schémas de disponibilité. Les combinaisons retenues suivent les cases remplies. La case du té réduit 90 × 50 est moins nette que les autres.
- Le tarif long dit que certaines valeurs du générateur 15 kW sont à confirmer. Elles sont marquées comme telles, pas complétées.
- Les pages techniques Kodsan et Niron indiquent que les valeurs sont indicatives et citent la documentation des fabricants.
