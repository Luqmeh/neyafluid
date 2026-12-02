# Catalogue produits

Les fiches sont dans [`data/products.json`](../data/products.json). Les marques sont dans [`data/brands.json`](../data/brands.json).

Aucun montant n'est stocké. Le site doit renvoyer vers NeyaFluid pour un devis.

76 fiches ont été constituées, soit 317 lignes de modèles, diamètres, finitions ou configurations. Une fiche regroupe les variantes d'un même article. Les diamètres PPR ne sont pas des fiches séparées.

Les catégories Climatisation et Pompes à chaleur sont prévues, mais ces quatre documents n'y décrivent aucun produit. Les meubles de salle de bain restent une famille à part.

| Catégorie | Fiches |
| --- | ---: |
| Chaudières électriques | 1 |
| Ballons et préparateurs ECS | 4 |
| Vases d'expansion et pressomats | 6 |
| Pompes et circulateurs | 11 |
| Pompes de relevage | 9 |
| Tubes et raccords PPR | 34 |
| Chauffage | 8 |
| Climatisation | 0 |
| Pompes à chaleur | 0 |
| Meubles de salle de bain | 3 |

## Chaudières électriques

**Chaudière électrique Ünmak série ÜEK.** Modèles ÜEK-9, 12, 18, 24, 30 et 36. Puissances 9 à 36 kW. Le ÜEK-9 est en 230 V ; les autres sont en 400 V. Dimensions de série 401 × 350 × 765 mm, poids 42 à 46 kg, pression de service 2 bar, eau chaude maximale 55 °C. Photo de série possible : `CHAUFFAGE/CHAUDIERE ELECTRIQUE UNMAK.jpg`. Ce n'est pas la photo du PDF, et elle ne prouve pas un kW précis.

Le tableau technique donne un débit d'eau chaude pour tous les modèles, y compris ceux désignés « chauffage seul ». À confirmer.

## Ballons et préparateurs ECS

Marque **Kodsan**. Quatre familles :

- Préparateur simple serpentin : 300, 500, 800 et 1000 L. Émail, 10 bar, 95 °C, anode magnésium.
- Préparateur double serpentin : mêmes volumes.
- Ballon de stockage : 500, 1000, 1500 et 2000 L, sans serpentin.
- Ballon tampon acier : 100, 200, 300, 500 et 1000 L, 6 bar.

Les diamètres, hauteurs, poids et raccords sont dans le JSON, d'après la page technique de `TARIF NF HEAT.pdf`. Isolation : polyuréthane 50 mm jusqu'à 500 L, 80 mm à partir de 800 L.

Aucune photo Kodsan dans l'archive. Les ballons nommés Ünmak ne doivent pas les remplacer.

## Vases d'expansion et pressomats

Marque **Imera**, Italie.

- Pressomat EF AV : 50, 60, 80, 100, 200, 300 et 500 L. 10 bar, précharge 1,5 bar, −10 à +100 °C, membrane EPDM interchangeable.
- Membranes de rechange AV50 à AV500. Pièces détachées, pas des doublons des réservoirs.
- Vases chauffage : 24, 35, 50 et 80 L. 5 bar, même plage de température, marquage CE (PED 97/23/CE).
- Pressostat, manomètre et raccord 5 voies : cités sans autre caractéristique.

Les images Reflex de l'archive sont une autre marque.

## Pompes et circulateurs

Marque **Baico**.

- CPD 25-60-180, chauffage et sanitaire bronze. Trois vitesses, 100 / 70 / 55 W.
- CPD 25-60-130 : tableau technique seulement, absent de la liste des désignations.
- CPD 32-80, chauffage et sanitaire bronze. Le document court écrit parfois CPD 32/60/180.
- SCPS 25-60-180 inox, dans le tarif long seulement.
- BBG 32-10, 32-12, 40-16 et 50-16. Le BBG 50-16 n'est que dans le tarif long. Le document court donne au BBG 32-10 un DN « 50 à 32 » ; le tarif long indique DN 32.
- Circulateurs en ligne BT 50-17-7, BT 50-22-11 et BT 65-24-22. Triphasé 400 V, fonte GG25, PN 12, −15 à 120 °C.

Le tarif donne des équivalences Wilo, DAB, IMP et Grundfos. Ce ne sont pas des produits photographiés. Les photos DAB et Wilo de l'archive ne sont pas des photos Baico.

## Pompes de relevage

- **Drafex** 14-8, 26-11, 32-14, 40-15, 48-19, 66-20 et 78-28. Mono et tri selon les modèles. Immersion maximale 5 m, environ 2 900 tr/min. Débit, HMT, câble et passage de solides sont dans le JSON. Pour 48-19, 66-20 et 78-28, la puissance absorbée et l'intensité ne sont pas chiffrées. La version tri du 32-14 est dans le tableau et pas dans la liste des désignations. La désignation du 40-15 dit 1,55 kW ; le tableau indique une P2 de 1,5 kW.
- Photo probable pour toute la série, sans modèle lisible : `POMPES/POMPE RELEVAGE BAICO- DRAFEX.jpg`.
- **Grincor 18-18** : pompe broyeur, 230 V, P2 1,5 kW. Pas de photo.
- **Drenex WQV** : vide-cave à flotteur, 0,45 à 1,5 kW, 220 V. Pas de débit ni de hauteur dans le document. Pas de photo.

## Tubes et raccords PPR

Marque **Niron**, fabricant cité : Nupi Industrie Italiane. Tube bleu ciel, PP-R, PN 20, SDR 6, diamètres 20 à 125 mm. Épaisseur, diamètre intérieur, poids au mètre et volume au mètre sont dans le JSON, ainsi que la pression admissible de 20 °C à 95 °C.

Les articles suivent : coudes 90° et 45°, manchon, té, bouchon, raccord union, bride, collet, vanne, raccords filetés, réductions, tés réduits, raccord ASELL, coudes dos d'âne, coude appliqué, coudes de réglage et robinets d'arrêt. Les références de robinets lues sont NRA, NRAPR020, NRAPR025 et NRS.

`TUBE CUIVRE.jpg` et `RETUBE PLANCHER.jpg` ne sont pas des tubes Niron.

## Chauffage

- **STCMOST Steambath** : 4,5 à 15 kW, mono ou tri selon le modèle, avec boîtier, buse et sonde. Les valeurs du 15 kW sont marquées à confirmer. `GENERATEUR A VAPEUR STEAM.jpg` est une autre photo, marque non lisible. Harvia n'est pas dans ces documents.
- **Reco** : thermoplongeurs 3, 6, 9 et 12 kW, bouchon 1"1/4, thermostat 30 à 110 °C.
- **Ferco Spider** : plaque 1380 × 700 mm, 0,97 m² utiles, épaisseur 19 / 41 mm, densité 27 kg/m³, lambda 0,032. Bande périphérique 25 et 50 m, coude de cintrage Ø16, agrafe nylon 40 mm. Les photos de plaques de l'archive ne portent pas la marque Ferco.
- **Astral Chemical** : antigel MPG concentré, bouteilles 1 L et 5 L, et liquide anti-tartre 5 L pour circuits frigorifiques.

## Meubles de salle de bain

Famille séparée, marque NeyaFluid. Pas de photo dans l'archive d'images. Les photos restent dans le catalogue PDF.

| Famille | Finitions | Références | Meuble imprimé |
| --- | --- | --- | --- |
| Nüva | Gris mat, noir mat | 2305G-80, 2305G-60, 2305B-80, 2305B-60 | 80\*50\*44 et 60\*50\*44 |
| Neyo | Noir mat, blanc mat | 02B-80, 02B-60, 02W-80, 02W-60 | 80\*47\*44 et 60\*47\*44 |
| Luméa | Crème | 6605-80, 6605-60 | 80\*47\*44 et 60\*47\*44 |

Points communs lus : fermeture douce, miroir LED avec armoire, tiroir compartimenté, installation décrite comme facile. L'unité des cotes n'est pas écrite.

## Images

| Situation | Fiches |
| --- | ---: |
| Photo d'archive probable, à ne pas prendre pour un modèle précis | 8 |
| Photo d'archive ambiguë | 2 |
| Aucune photo d'archive | 63 |
| Photos seulement dans le PDF salle de bain | 3 |

Les deux fichiers d'archive réellement rapprochés sont la chaudière Ünmak et la pompe Drafex. Les 8 fiches « probables » viennent du fait que les sept modèles Drafex partagent cette seule photo.

## Doublons

`TARIF NF 27 MSJ.pdf` reprend une partie de `TARIF NF HEAT.pdf`. Une seule fiche a été gardée, avec les deux documents en source. Ce n'est pas un produit en double.

Les membranes Imera reprennent les tailles des pressomats. Ce sont des pièces de rechange.

Aucun autre article n'est répété sous deux noms. Les écarts de dénomination (CPD 32/60 contre 32/80, « Drafex 1 32-14 ») sont signalés dans les fiches, pas fusionnés en silence.

## À faire confirmer

31 fiches portent un avertissement. Les points qui bloquent une publication :

- Chaudières « chauffage seul » qui ont quand même un débit d'eau chaude dans le tableau.
- ÜEK-18 absent de la liste commerciale du document court.
- CPD 25-60-130 absent de la liste des désignations.
- CPD 32-80 contre l'écriture 32/60 du document court.
- DN du BBG 32-10.
- Drafex 32-14 tri absent de la liste commerciale, et 1,55 kW contre 1,5 kW pour le 40-15.
- Puissance absorbée non chiffrée pour Drafex 48-19, 66-20 et 78-28.
- Valeurs marquées à confirmer sur le Steambath 15 kW.
- Quelle photo correspond à quel modèle Drafex, Ünmak, vapeur et plaque Ferco.
- Ne pas illustrer Kodsan avec des photos Ünmak, ni Imera avec des photos Reflex.
- Unité des cotes des meubles.
- Deux adresses e-mail différentes.
- La case de té réduit Niron 90 × 50, dont la mise en page du tableau est moins nette.
