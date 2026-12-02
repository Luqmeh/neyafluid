# Registre de validation technique

Date du dossier : 2 décembre 2026.

Ce registre reprend les 31 fiches déjà marquées dans `data/products.json`. Aucune valeur n'a été corrigée, complétée ou retirée. Les deux écritures en conflit restent côte à côte. Le statut de départ de chaque fiche est **Pending**.

Les réponses se portent dans `data/neyafluid-validation.xlsx`, feuille `Technical validation`. Les statuts possibles sont Pending, Confirmed et Correction required.

Les numéros de page sont ceux des fichiers PDF, tels qu'enregistrés à l'extraction.

Fiches dans ce registre : 31.

## 1. Chaudière électrique Ünmak série ÜEK

- **Statut :** Pending
- **Fabricant :** Ünmak
- **Modèle / référence :** ÜEK-9 ; ÜEK-12 ; ÜEK-18 ; ÜEK-24 ; ÜEK-30 ; ÜEK-36
- **Catégorie :** Chaudières électriques
- **Document et pages :**

  - `assets/source/company-documents/TARIF NF HEAT.pdf — page 2`
  - `assets/source/company-documents/TARIF NF 27 MSJ.pdf — page 2`

- **Écart ou incertitude :**

  - Le tableau technique donne un débit d'eau chaude pour tous les modèles, y compris ceux désignés « chauffage seul ».
  - La ligne commerciale ÜEK-18 figure dans TARIF NF HEAT et pas dans TARIF NF 27 MSJ.
  - ÜEK-12 n'a pas de ligne « chauffage seul » dans les désignations lues.

- **Question :** Le débit d'eau chaude sanitaire indiqué pour les modèles désignés « chauffage seul » doit-il être publié ? Le ÜEK-18, présent dans TARIF NF HEAT et absent de la liste commerciale de TARIF NF 27 MSJ, reste-t-il au catalogue ? Le ÜEK-12 existe-t-il aussi en version « chauffage seul » ?

**Spécification extraite, sans modification**

```text
Chaudière électrique pour le chauffage et, selon la configuration, l'eau chaude sanitaire. Régulation électronique à 9 étages, programmation horaire, circuit fermé anticorrosion et sécurités de pression, surchauffe, manque d'eau et antigel.

Points extraits :
- Régulation selon la température d'eau et programmation horaire
- Contrôle à distance par télécommande ou thermostat d'ambiance
- Relais différentiel
- Fonctionnement décrit comme silencieux et format compact

Caractéristiques :
Pression de service (bar) : 2
Eau chaude maximale (°C) : 55
Dimensions (mm) : 401 × 350 × 765 mm
Poids (kg) : 42 – 46
Raccord chauffage : 3/4"
Raccord eau chaude : 1/2"
Note du document : Ces valeurs sont données une seule fois pour toute la série, pas modèle par modèle.

Variantes extraites :

ÜEK-9
Modèle : ÜEK-9
Puissance (kW) : 9
Puissance (kcal/h) : 7740
Débit d'eau chaude sanitaire indiqué (L/h) : 350
Alimentation : 230 V – 50 Hz
Configurations : - Monophasé, chauffage seul

ÜEK-12
Modèle : ÜEK-12
Puissance (kW) : 12
Puissance (kcal/h) : 10320
Débit d'eau chaude sanitaire indiqué (L/h) : 450
Alimentation : 400 V – 50 Hz
Configurations : - Triphasé, chauffage et sanitaire

ÜEK-18
Modèle : ÜEK-18
Puissance (kW) : 18
Puissance (kcal/h) : 15480
Débit d'eau chaude sanitaire indiqué (L/h) : 600
Alimentation : 400 V – 50 Hz
Configurations : - Triphasé, chauffage seul

ÜEK-24
Modèle : ÜEK-24
Puissance (kW) : 24
Puissance (kcal/h) : 20640
Débit d'eau chaude sanitaire indiqué (L/h) : 600
Alimentation : 400 V – 50 Hz
Configurations : - Triphasé, chauffage seul
- Triphasé, chauffage et sanitaire

ÜEK-30
Modèle : ÜEK-30
Puissance (kW) : 30
Puissance (kcal/h) : 25800
Débit d'eau chaude sanitaire indiqué (L/h) : 720
Alimentation : 400 V – 50 Hz
Configurations : - Triphasé, chauffage seul

ÜEK-36
Modèle : ÜEK-36
Puissance (kW) : 36
Puissance (kcal/h) : 30960
Débit d'eau chaude sanitaire indiqué (L/h) : 720
Alimentation : 400 V – 50 Hz
Configurations : - Triphasé, chauffage seul
- Triphasé, chauffage et sanitaire
```

## 2. Préparateur d'eau chaude sanitaire Kodsan à simple serpentin

- **Statut :** Pending
- **Fabricant :** Kodsan
- **Modèle / référence :** 300 L ; 500 L ; 800 L ; 1000 L
- **Catégorie :** Ballons et préparateurs ECS
- **Document et pages :**

  - `assets/source/company-documents/TARIF NF HEAT.pdf — pages 3, 4`
  - `assets/source/company-documents/TARIF NF 27 MSJ.pdf — page 3`

- **Écart ou incertitude :**

  - Les photos de ballons Ünmak de l'archive ne sont pas des photos Kodsan et ne doivent pas illustrer ces produits.

- **Question :** Les volumes 300, 500, 800 et 1000 L et l'exécution à simple serpentin sont-ils confirmés ? Confirmez que les photos de ballons Ünmak de l'archive ne doivent pas illustrer ce préparateur.

**Spécification extraite, sans modification**

```text
Ballon préparateur émaillé à un serpentin, avec anode magnésium.

Caractéristiques :
Norme : DIN 4753-3 pour les cuves émaillées
Fabrication : Directive 2014/68/UE, TS EN 13445-3, TS 736 et TS EN 12897, d'après la documentation KODSAN citée
Note sur les dimensions : H est la hauteur, H inclinée est la hauteur pour le passage de porte. Raccords filetés femelles. Valeurs indiquées comme indicatives.
Revêtement intérieur : Émaillé (DIN 4753-3)
Pression sanitaire maximale (bar) : 10
Température sanitaire maximale (°C) : 95
Échangeur : 1 serpentin, 110 °C
Protection : Anode magnésium
Équipement :
Jusqu'à 500 L :
Isolation : Polyuréthane rigide 50 mm
Enveloppe : Enveloppe polyéthylène
Bride de visite (mm) : 100
Thermomètre (mm) : 63
Doigts de gant : Ø 9 mm × 2
À partir de 800 L :
Isolation : Polyuréthane souple 80 mm
Enveloppe : Simili cuir (vinyle)
Bride de visite (mm) : 125
Thermomètre (mm) : 100
Doigts de gant : Ø 9 mm × 2
Appoint électrique : Appoint électrique possible en option : 1½" jusqu'à 500 L, 2" à partir de 800 L.
Notes d'installation :
- Soupape de sécurité à membrane montée plus haut que le haut du ballon.
- Anode magnésium à contrôler et à remplacer lorsqu'elle est usée.
- Vérifier la hauteur inclinée avant livraison.

Variantes extraites :

300 L
Volume (L) : 300
Diamètre (mm) : 580
Hauteur (mm) : 1860
Hauteur inclinée (mm) : 1950
Poids (kg) : 98
Raccord : 1¼" serpentin

500 L
Volume (L) : 500
Diamètre (mm) : 740
Hauteur (mm) : 1845
Hauteur inclinée (mm) : 1990
Poids (kg) : 150
Raccord : 1¼" serpentin

800 L
Volume (L) : 800
Diamètre (mm) : 910
Hauteur (mm) : 2110
Hauteur inclinée (mm) : 2300
Poids (kg) : 245
Raccord : 1¼" serpentin

1000 L
Volume (L) : 1000
Diamètre (mm) : 1010
Hauteur (mm) : 2070
Hauteur inclinée (mm) : 2305
Poids (kg) : 260
Raccord : 1¼" serpentin
```

## 3. Préparateur d'eau chaude sanitaire Kodsan à double serpentin

- **Statut :** Pending
- **Fabricant :** Kodsan
- **Modèle / référence :** 300 L ; 500 L ; 800 L ; 1000 L
- **Catégorie :** Ballons et préparateurs ECS
- **Document et pages :**

  - `assets/source/company-documents/TARIF NF HEAT.pdf — pages 3, 4`
  - `assets/source/company-documents/TARIF NF 27 MSJ.pdf — page 3`

- **Écart ou incertitude :**

  - Même réserve que pour le préparateur simple : ne pas utiliser les photos de ballons Ünmak.

- **Question :** Les volumes 300, 500, 800 et 1000 L et l'exécution à double serpentin sont-ils confirmés ? Confirmez que les photos de ballons Ünmak de l'archive ne doivent pas illustrer ce préparateur.

**Spécification extraite, sans modification**

```text
Ballon préparateur émaillé à deux serpentins, avec anode magnésium.

Caractéristiques :
Norme : DIN 4753-3 pour les cuves émaillées
Fabrication : Directive 2014/68/UE, TS EN 13445-3, TS 736 et TS EN 12897, d'après la documentation KODSAN citée
Note sur les dimensions : H est la hauteur, H inclinée est la hauteur pour le passage de porte. Raccords filetés femelles. Valeurs indiquées comme indicatives.
Revêtement intérieur : Émaillé (DIN 4753-3)
Pression sanitaire maximale (bar) : 10
Température sanitaire maximale (°C) : 95
Échangeur : 2 serpentins, 110 °C
Protection : Anode magnésium
Équipement :
Jusqu'à 500 L :
Isolation : Polyuréthane rigide 50 mm
Enveloppe : Enveloppe polyéthylène
Bride de visite (mm) : 100
Thermomètre (mm) : 63
Doigts de gant : Ø 9 mm × 2
À partir de 800 L :
Isolation : Polyuréthane souple 80 mm
Enveloppe : Simili cuir (vinyle)
Bride de visite (mm) : 125
Thermomètre (mm) : 100
Doigts de gant : Ø 9 mm × 2
Appoint électrique : Appoint électrique possible en option : 1½" jusqu'à 500 L, 2" à partir de 800 L.
Notes d'installation :
- Soupape de sécurité à membrane montée plus haut que le haut du ballon.
- Anode magnésium à contrôler et à remplacer lorsqu'elle est usée.
- Vérifier la hauteur inclinée avant livraison.

Variantes extraites :

300 L
Volume (L) : 300
Diamètre (mm) : 580
Hauteur (mm) : 1860
Hauteur inclinée (mm) : 1950
Poids (kg) : 104
Raccord : 1¼" serpentins

500 L
Volume (L) : 500
Diamètre (mm) : 740
Hauteur (mm) : 1845
Hauteur inclinée (mm) : 1990
Poids (kg) : 178
Raccord : 1¼" serpentins

800 L
Volume (L) : 800
Diamètre (mm) : 910
Hauteur (mm) : 2110
Hauteur inclinée (mm) : 2300
Poids (kg) : 275
Raccord : 1¼" serpentins

1000 L
Volume (L) : 1000
Diamètre (mm) : 1010
Hauteur (mm) : 2070
Hauteur inclinée (mm) : 2305
Poids (kg) : 290
Raccord : 1¼" serpentins
```

## 4. Ballon tampon Kodsan

- **Statut :** Pending
- **Fabricant :** Kodsan
- **Modèle / référence :** 100 L ; 200 L ; 300 L ; 500 L ; 1000 L
- **Catégorie :** Ballons et préparateurs ECS
- **Document et pages :**

  - `assets/source/company-documents/TARIF NF HEAT.pdf — pages 3, 4`
  - `assets/source/company-documents/TARIF NF 27 MSJ.pdf — page 3`

- **Écart ou incertitude :**

  - BALLON TAMPON UNMAK.jpg est une photo Ünmak, pas une photo Kodsan.

- **Question :** Les volumes 100, 200, 300, 500 et 1000 L sont-ils confirmés ? Confirmez que BALLON TAMPON UNMAK.jpg n'est pas une photo de ce ballon Kodsan.

**Spécification extraite, sans modification**

```text
Ballon tampon en acier pour circuit fermé, sans serpentin.

Caractéristiques :
Norme : DIN 4753-3 pour les cuves émaillées
Fabrication : Directive 2014/68/UE, TS EN 13445-3, TS 736 et TS EN 12897, d'après la documentation KODSAN citée
Note sur les dimensions : H est la hauteur, H inclinée est la hauteur pour le passage de porte. Raccords filetés femelles. Valeurs indiquées comme indicatives.
Revêtement intérieur : Acier (circuit fermé)
Pression maximale (bar) : 6
Température maximale (°C) : 95
Échangeur : Sans serpentin
Protection : non indiqué dans le document
Bride de visite : En option. De série sur les préparateurs et le ballon de stockage.
Équipement :
Jusqu'à 500 L :
Isolation : Polyuréthane rigide 50 mm
Enveloppe : Enveloppe polyéthylène
Bride de visite (mm) : 100
Thermomètre (mm) : 63
Doigts de gant : Ø 9 mm × 2
À partir de 800 L :
Isolation : Polyuréthane souple 80 mm
Enveloppe : Simili cuir (vinyle)
Bride de visite (mm) : 125
Thermomètre (mm) : 100
Doigts de gant : Ø 9 mm × 2
Appoint électrique : Appoint électrique possible en option : 1½" jusqu'à 500 L, 2" à partir de 800 L.
Notes d'installation :
- Soupape de sécurité à membrane montée plus haut que le haut du ballon.
- Anode magnésium à contrôler et à remplacer lorsqu'elle est usée.
- Vérifier la hauteur inclinée avant livraison.

Variantes extraites :

100 L
Volume (L) : 100
Diamètre (mm) : 480
Hauteur (mm) : 1110
Hauteur inclinée (mm) : 1210
Poids (kg) : 36
Raccord : 1" énergie

200 L
Volume (L) : 200
Diamètre (mm) : 580
Hauteur (mm) : 1340
Hauteur inclinée (mm) : 1460
Poids (kg) : 60
Raccord : 1¼" énergie

300 L
Volume (L) : 300
Diamètre (mm) : 700
Hauteur (mm) : 1220
Hauteur inclinée (mm) : 1410
Poids (kg) : 70
Raccord : 1¼" énergie

500 L
Volume (L) : 500
Diamètre (mm) : 740
Hauteur (mm) : 1845
Hauteur inclinée (mm) : 1990
Poids (kg) : 106
Raccord : 1¼" énergie

1000 L
Volume (L) : 1000
Diamètre (mm) : 1010
Hauteur (mm) : 2070
Hauteur inclinée (mm) : 2305
Poids (kg) : 197
Raccord : 1½" énergie
```

## 5. Pressomat Imera EF AV

- **Statut :** Pending
- **Fabricant :** Imera
- **Modèle / référence :** EF AV 50 ; EF AV 60 ; EF AV 80 ; EF AV 100 ; EF AV 200 ; EF AV 300 ; EF AV 500
- **Catégorie :** Vases d'expansion et pressomats
- **Document et pages :**

  - `assets/source/company-documents/TARIF NF HEAT.pdf — page 5`

- **Écart ou incertitude :**

  - Les fichiers Reflex de l'archive, dont PRESSOMAT REFLEX.png, montrent des vases Reflex. Ce ne sont pas des pressomats Imera.
  - PRESSOMAT REFLEX.JPG est un fichier vide.

- **Question :** Les modèles EF AV 50, 60, 80, 100, 200, 300 et 500 sont-ils les pressomats Imera à publier ? Confirmez que les fichiers Reflex de l'archive, y compris PRESSOMAT REFLEX.png et le fichier PRESSOMAT REFLEX.JPG vide, ne sont pas des pressomats Imera.

**Spécification extraite, sans modification**

```text
Réservoir à membrane interchangeable pour pompe de puits et surpresseur. Fabrication Imera, Italie.

Caractéristiques :
Pression maximale (bar) : 10
Précharge (bar) : 1,5
Plage de température (°C) : -10 à +100
Membrane : EPDM interchangeable
Origine : Italie

Variantes extraites :

EF AV 50
Modèle : EF AV 50
Volume (L) : 50
Diamètre (mm) : 365
Hauteur (mm) : 656
Raccord : 1"

EF AV 60
Modèle : EF AV 60
Volume (L) : 60
Diamètre (mm) : 365
Hauteur (mm) : 761
Raccord : 1"

EF AV 80
Modèle : EF AV 80
Volume (L) : 80
Diamètre (mm) : 410
Hauteur (mm) : 790
Raccord : 1"

EF AV 100
Modèle : EF AV 100
Volume (L) : 100
Diamètre (mm) : 495
Hauteur (mm) : 774
Raccord : 1"

EF AV 200
Modèle : EF AV 200
Volume (L) : 200
Diamètre (mm) : 600
Hauteur (mm) : 1020
Raccord : 1"1/4

EF AV 300
Modèle : EF AV 300
Volume (L) : 300
Diamètre (mm) : 650
Hauteur (mm) : 1243
Raccord : 1"1/4

EF AV 500
Modèle : EF AV 500
Volume (L) : 500
Diamètre (mm) : 750
Hauteur (mm) : 1493
Raccord : 1"1/4
```

## 6. Vase d'expansion chauffage Imera

- **Statut :** Pending
- **Fabricant :** Imera
- **Modèle / référence :** 24 L ; 35 L ; 50 L ; 80 L
- **Catégorie :** Vases d'expansion et pressomats
- **Document et pages :**

  - `assets/source/company-documents/TARIF NF HEAT.pdf — page 6`

- **Écart ou incertitude :**

  - VASE D'EXPANSION REFLEX.png est un vase Reflex, pas un vase Imera.

- **Question :** Les volumes 24, 35, 50 et 80 L sont-ils confirmés ? Confirmez que VASE D'EXPANSION REFLEX.png n'est pas un vase Imera.

**Spécification extraite, sans modification**

```text
Réservoir à membrane interchangeable pour circuit de chauffage. Marquage CE cité (PED 97/23/CE).

Caractéristiques :
Pression maximale (bar) : 5
Précharge (bar) : 1,5
Plage de température (°C) : -10 à +100
Membrane : EPDM interchangeable
Origine : Italie
Marquage : CE (PED 97/23/CE)

Variantes extraites :

24 L
Volume (L) : 24
Diamètre (mm) : 280
Hauteur (mm) : 492
Raccord : 3/4"

35 L
Volume (L) : 35
Diamètre (mm) : 365
Hauteur (mm) : 450
Raccord : 3/4"

50 L
Volume (L) : 50
Diamètre (mm) : 365
Hauteur (mm) : 564
Raccord : 3/4"

80 L
Volume (L) : 80
Diamètre (mm) : 410
Hauteur (mm) : 687
Raccord : 1"
```

## 7. Pressostat

- **Statut :** Pending
- **Fabricant :** Imera
- **Modèle / référence :** Aucune référence chiffrée dans le document
- **Catégorie :** Vases d'expansion et pressomats
- **Document et pages :**

  - `assets/source/company-documents/TARIF NF HEAT.pdf — page 6`

- **Écart ou incertitude :**

  - Le document ne précise pas le fabricant de cet accessoire au-delà de sa place sur la page Imera.

- **Question :** Ce pressostat est-il fabriqué par Imera, ou seulement cité sur la page Imera ? Quelle référence et quelles caractéristiques faut-il publier, si elles existent ?

**Spécification extraite, sans modification**

```text
Accessoire cité avec les vases d'expansion Imera. Aucune caractéristique technique supplémentaire n'est donnée.

Caractéristiques : aucune caractéristique chiffrée extraite.

Variantes extraites : aucune.
```

## 8. Manomètre

- **Statut :** Pending
- **Fabricant :** Imera
- **Modèle / référence :** Aucune référence chiffrée dans le document
- **Catégorie :** Vases d'expansion et pressomats
- **Document et pages :**

  - `assets/source/company-documents/TARIF NF HEAT.pdf — page 6`

- **Écart ou incertitude :**

  - Le document ne précise pas le fabricant de cet accessoire au-delà de sa place sur la page Imera.

- **Question :** Ce manomètre est-il fabriqué par Imera, ou seulement cité sur la page Imera ? Quelle référence et quelles caractéristiques faut-il publier, si elles existent ?

**Spécification extraite, sans modification**

```text
Accessoire cité avec les vases d'expansion Imera. Aucune caractéristique technique supplémentaire n'est donnée.

Caractéristiques : aucune caractéristique chiffrée extraite.

Variantes extraites : aucune.
```

## 9. Raccord 5 voies

- **Statut :** Pending
- **Fabricant :** Imera
- **Modèle / référence :** Aucune référence chiffrée dans le document
- **Catégorie :** Vases d'expansion et pressomats
- **Document et pages :**

  - `assets/source/company-documents/TARIF NF HEAT.pdf — page 6`

- **Écart ou incertitude :**

  - Le document ne précise pas le fabricant de cet accessoire au-delà de sa place sur la page Imera.

- **Question :** Ce raccord 5 voies est-il fabriqué par Imera, ou seulement cité sur la page Imera ? Quelle référence et quelles caractéristiques faut-il publier, si elles existent ?

**Spécification extraite, sans modification**

```text
Accessoire cité avec les vases d'expansion Imera. Aucune caractéristique technique supplémentaire n'est donnée.

Caractéristiques : aucune caractéristique chiffrée extraite.

Variantes extraites : aucune.
```

## 10. Circulateur Baico CPD 25-60-180

- **Statut :** Pending
- **Fabricant :** Baico
- **Modèle / référence :** Circulateur Baico CPD 25-60-180 — Chauffage ; Circulateur Baico CPD 25-60-180 — Sanitaire bronze
- **Catégorie :** Pompes et circulateurs
- **Document et pages :**

  - `assets/source/company-documents/TARIF NF HEAT.pdf — pages 7, 8`
  - `assets/source/company-documents/TARIF NF 27 MSJ.pdf — page 4`

- **Écart ou incertitude :**

  - Les photos DAB et Wilo de l'archive sont d'autres marques. Le tableau ne les présente que comme équivalences.

- **Question :** Les deux exécutions, chauffage et sanitaire bronze, et les valeurs du tableau sont-elles confirmées ? Confirmez que les photos DAB et Wilo de l'archive sont des équivalences, pas des photos de la pompe Baico.

**Spécification extraite, sans modification**

```text
Circulateur trois vitesses. Version chauffage et version sanitaire bronze.

Caractéristiques :
Diamètre nominal : G1"1/2
Puissance absorbée P1 (W) : 100 / 70 / 55
Intensité (A) : 0,45 / 0,35 / 0,25
Dimensions (mm) : H 130, H1 105, L 180, B 130 mm
Poids (kg) : 3,34
Nombre de vitesses : 3

Variantes extraites :

Circulateur Baico CPD 25-60-180 — Chauffage
Exécution : Chauffage

Circulateur Baico CPD 25-60-180 — Sanitaire bronze
Exécution : Sanitaire bronze

Équivalences citées dans le document. Ce ne sont pas des photos ni des produits ajoutés :
- Contexte : Équivalence indiquée dans le document ; Baico : CPD25/60/180 ; Wilo : STAR RS 25/6 ; DAB : VA 55/180 ; IMP : GHN 25/40 ; Grundfos : UPS 25-40
- Contexte : Ligne marquée sanitaire ; Baico : CPD25/60/180 bronze ; Wilo : STAR-Z 25/6 ; DAB : VS 65/180 ; IMP : SAN 25-6 ; Grundfos : UPS 25-60 B
```

## 11. Circulateur Baico CPD 25-60-130

- **Statut :** Pending
- **Fabricant :** Baico
- **Modèle / référence :** Circulateur Baico CPD 25-60-130
- **Catégorie :** Pompes et circulateurs
- **Document et pages :**

  - `assets/source/company-documents/TARIF NF HEAT.pdf — page 7`
  - `assets/source/company-documents/TARIF NF 27 MSJ.pdf — page 4`

- **Écart ou incertitude :**

  - Ce modèle est dans le tableau technique des deux documents et n'apparaît pas dans la liste des désignations.

- **Question :** Ce modèle est dans le tableau technique des deux tarifs et pas dans les listes de désignations. Doit-il être publié ?

**Spécification extraite, sans modification**

```text
Circulateur trois vitesses, entraxe 130 mm. Présent dans le tableau technique.

Caractéristiques :
Diamètre nominal : G1"1/2
Puissance absorbée P1 (W) : 100 / 70 / 55
Intensité (A) : 0,45 / 0,35 / 0,25
Dimensions (mm) : H 130, H1 105, L 130, B 130 mm
Poids (kg) : 3
Nombre de vitesses : 3

Variantes extraites : aucune.
```

## 12. Circulateur Baico CPD 32-80

- **Statut :** Pending
- **Fabricant :** Baico
- **Modèle / référence :** Circulateur Baico CPD 32-80 — Chauffage ; Circulateur Baico CPD 32-80 — Sanitaire bronze
- **Catégorie :** Pompes et circulateurs
- **Document et pages :**

  - `assets/source/company-documents/TARIF NF HEAT.pdf — pages 7, 8`
  - `assets/source/company-documents/TARIF NF 27 MSJ.pdf — page 4`

- **Écart ou incertitude :**

  - TARIF NF 27 MSJ écrit « CPD 32/60/180 » dans la liste des désignations, alors que son tableau technique et TARIF NF HEAT indiquent CPD 32-80.

- **Question :** Quelle désignation faut-il retenir : CPD 32-80, comme TARIF NF HEAT et les tableaux techniques, ou CPD 32/60/180, comme la liste de désignations de TARIF NF 27 MSJ ?

**Spécification extraite, sans modification**

```text
Circulateur trois vitesses. TARIF NF HEAT le désigne CPD 32/80/180, en chauffage et en sanitaire bronze.

Caractéristiques :
Diamètre nominal : G2"
Puissance absorbée P1 (W) : 245 / 190 / 135
Intensité (A) : 1,1 / 0,85 / 0,6
Dimensions (mm) : H 160, H1 130, L 180, B 150 mm
Poids (kg) : 6
Nombre de vitesses : 3

Variantes extraites :

Circulateur Baico CPD 32-80 — Chauffage
Exécution : Chauffage

Circulateur Baico CPD 32-80 — Sanitaire bronze
Exécution : Sanitaire bronze

Équivalences citées dans le document. Ce ne sont pas des photos ni des produits ajoutés :
- Contexte : Équivalence indiquée dans le document ; Baico : CPD32/80/180 ; Wilo : STAR RS 30/6 ; DAB : VA 65/180 X ; IMP : GHN 32/65 ; Grundfos : UPS 25-60
```

## 13. Circulateur Baico BBG 32-10

- **Statut :** Pending
- **Fabricant :** Baico
- **Modèle / référence :** BBG 32-10
- **Catégorie :** Pompes et circulateurs
- **Document et pages :**

  - `assets/source/company-documents/TARIF NF HEAT.pdf — pages 7, 8`
  - `assets/source/company-documents/TARIF NF 27 MSJ.pdf — page 4`

- **Écart ou incertitude :**

  - TARIF NF 27 MSJ indique un DN « 50 à 32 ». TARIF NF HEAT indique DN 32.
  - Les équivalences Wilo, DAB, IMP et Grundfos ne sont pas des photos de la pompe Baico.

- **Question :** Quel diamètre nominal faut-il retenir : DN 32, comme TARIF NF HEAT, ou « 50 à 32 », comme TARIF NF 27 MSJ ?

**Spécification extraite, sans modification**

```text
Circulateur monophasé Baico série BBG.

Caractéristiques :
Modèle : BBG 32-10
Puissance (W) : 370
Tension (V) : 220
Débit maximal (m³/h) : 10
Hauteur maximale (m) : 10
Diamètre nominal (mm) : 32
Longueur (mm) : 220
Hauteur (mm) : 190

Variantes extraites : aucune.

Équivalences citées dans le document. Ce ne sont pas des photos ni des produits ajoutés :
- Baico : BBG 32-10 ; Wilo : TOP-S 30/7 ; DAB : A 50/180 XM ; IMP : GHN 32/70 ; Grundfos : UPS 32-80
- Baico : BBG 32-10 ; Wilo : TOP-S 30/10 ; DAB : A 110/180 M ; IMP : GHN 32/12 ; Grundfos : non indiqué dans le document
```

## 14. Circulateur Baico BBG 50-16

- **Statut :** Pending
- **Fabricant :** Baico
- **Modèle / référence :** BBG 50-16
- **Catégorie :** Pompes et circulateurs
- **Document et pages :**

  - `assets/source/company-documents/TARIF NF HEAT.pdf — page 7`

- **Écart ou incertitude :**

  - Présent dans TARIF NF HEAT seulement.

- **Question :** Ce circulateur n'apparaît que dans TARIF NF HEAT. Doit-il figurer au catalogue ?

**Spécification extraite, sans modification**

```text
Circulateur monophasé Baico série BBG.

Caractéristiques :
Modèle : BBG 50-16
Puissance (W) : 1500
Tension (V) : 220
Débit maximal (m³/h) : 19
Hauteur maximale (m) : 16
Diamètre nominal (mm) : 50
Longueur (mm) : 280
Hauteur (mm) : 230
Exécution : Bride

Variantes extraites : aucune.
```

## 15. Pompe de relevage Baico Drafex 14-8

- **Statut :** Pending
- **Fabricant :** Baico
- **Modèle / référence :** Pompe de relevage Baico Drafex 14-8 — 230 V monophasé
- **Catégorie :** Pompes de relevage
- **Document et pages :**

  - `assets/source/company-documents/TARIF NF HEAT.pdf — page 9`
  - `assets/source/company-documents/TARIF NF 27 MSJ.pdf — page 5`

- **Écart ou incertitude :**

  - Confirmer quel modèle est photographié avant de réutiliser l'image sur une fiche précise.

- **Question :** Quel modèle est photographié sur POMPE RELEVAGE BAICO- DRAFEX.jpg ? Cette photo peut-elle servir de visuel de série, ou faut-il une photo du Drafex 14-8 ?

**Spécification extraite, sans modification**

```text
Pompe de relevage submersible Baico, série Drafex.

Caractéristiques :
Immersion maximale (m) : 5
Vitesse (tr/min) : 2900
Câble d'alimentation : H05 RNF
Passage de solides : La page annonce un passage de solides de 30 à 40 mm pour la série. Le tableau donne une valeur par modèle.

Variantes extraites :

Pompe de relevage Baico Drafex 14-8 — 230 V monophasé
Phase : MA
Alimentation : 230 V monophasé
Puissance absorbée P1 (kW) : 0,58
Puissance restituée P2 (kW) : 0,55
Puissance (HP) : 0,75
Intensité (A) : 2,8
Débit maximal (m³/h) : 14
Hauteur maximale (m) : 8,2
Refoulement : 1"1/4
Longueur de câble (m) : 6
Poids (kg) : 5,5
Passage de solides (mm) : 30
```

## 16. Pompe de relevage Baico Drafex 26-11

- **Statut :** Pending
- **Fabricant :** Baico
- **Modèle / référence :** Pompe de relevage Baico Drafex 26-11 — 230 V monophasé
- **Catégorie :** Pompes de relevage
- **Document et pages :**

  - `assets/source/company-documents/TARIF NF HEAT.pdf — page 9`
  - `assets/source/company-documents/TARIF NF 27 MSJ.pdf — page 5`

- **Écart ou incertitude :**

  - Confirmer quel modèle est photographié avant de réutiliser l'image sur une fiche précise.

- **Question :** Quel modèle est photographié sur POMPE RELEVAGE BAICO- DRAFEX.jpg ? Cette photo peut-elle servir de visuel de série, ou faut-il une photo du Drafex 26-11 ?

**Spécification extraite, sans modification**

```text
Pompe de relevage submersible Baico, série Drafex.

Caractéristiques :
Immersion maximale (m) : 5
Vitesse (tr/min) : 2900
Câble d'alimentation : H05 RNF
Passage de solides : La page annonce un passage de solides de 30 à 40 mm pour la série. Le tableau donne une valeur par modèle.

Variantes extraites :

Pompe de relevage Baico Drafex 26-11 — 230 V monophasé
Phase : MA
Alimentation : 230 V monophasé
Puissance absorbée P1 (kW) : 1,1
Puissance restituée P2 (kW) : 0,75
Puissance (HP) : 1
Intensité (A) : 5,4
Débit maximal (m³/h) : 27,2
Hauteur maximale (m) : 11,7
Refoulement : 2"
Longueur de câble (m) : 8
Poids (kg) : 17,5
Passage de solides (mm) : 40
```

## 17. Pompe de relevage Baico Drafex 32-14

- **Statut :** Pending
- **Fabricant :** Baico
- **Modèle / référence :** Pompe de relevage Baico Drafex 32-14 — 230 V monophasé ; Pompe de relevage Baico Drafex 32-14 — 400 V triphasé
- **Catégorie :** Pompes de relevage
- **Document et pages :**

  - `assets/source/company-documents/TARIF NF HEAT.pdf — page 9`
  - `assets/source/company-documents/TARIF NF 27 MSJ.pdf — page 5`

- **Écart ou incertitude :**

  - La version triphasée est dans le tableau technique de TARIF NF HEAT et pas dans la liste des désignations. TARIF NF 27 MSJ écrit « DRAFEX 1 32-14 ».
  - Confirmer quel modèle est photographié avant de réutiliser l'image sur une fiche précise.

- **Question :** La version triphasée, présente dans le tableau de TARIF NF HEAT et absente de la liste des désignations, doit-elle être publiée ? « DRAFEX 1 32-14 » dans TARIF NF 27 MSJ est-il le même produit que « DRAFEX 32-14 » ? Quel modèle est sur la photo de série ?

**Spécification extraite, sans modification**

```text
Pompe de relevage submersible Baico, série Drafex.

Caractéristiques :
Immersion maximale (m) : 5
Vitesse (tr/min) : 2900
Câble d'alimentation : H05 RNF
Passage de solides : La page annonce un passage de solides de 30 à 40 mm pour la série. Le tableau donne une valeur par modèle.

Variantes extraites :

Pompe de relevage Baico Drafex 32-14 — 230 V monophasé
Phase : MA
Alimentation : 230 V monophasé
Puissance absorbée P1 (kW) : 1,8
Puissance restituée P2 (kW) : 1,1
Puissance (HP) : 1,5
Intensité (A) : 7,5
Débit maximal (m³/h) : 27,9
Hauteur maximale (m) : 13,7
Refoulement : 2"
Longueur de câble (m) : 8
Poids (kg) : 19
Passage de solides (mm) : 40

Pompe de relevage Baico Drafex 32-14 — 400 V triphasé
Phase : tri
Alimentation : 400 V triphasé
Puissance absorbée P1 (kW) : 1,8
Puissance restituée P2 (kW) : 1,1
Puissance (HP) : 1,5
Intensité (A) : 3,2
Débit maximal (m³/h) : 27,9
Hauteur maximale (m) : 13,7
Refoulement : 2"
Longueur de câble (m) : 8
Poids (kg) : 19
Passage de solides (mm) : 40
```

## 18. Pompe de relevage Baico Drafex 40-15

- **Statut :** Pending
- **Fabricant :** Baico
- **Modèle / référence :** Pompe de relevage Baico Drafex 40-15 — 230 V monophasé ; Pompe de relevage Baico Drafex 40-15 — 400 V triphasé
- **Catégorie :** Pompes de relevage
- **Document et pages :**

  - `assets/source/company-documents/TARIF NF HEAT.pdf — page 9`
  - `assets/source/company-documents/TARIF NF 27 MSJ.pdf — page 5`

- **Écart ou incertitude :**

  - La désignation commerciale indique 1,55 kW. Le tableau technique indique P2 = 1,5 kW (2 HP).
  - Confirmer quel modèle est photographié avant de réutiliser l'image sur une fiche précise.

- **Question :** Faut-il publier 1,55 kW, comme les deux listes commerciales, ou P2 = 1,5 kW (2 HP), comme le tableau technique ? Quel modèle est sur la photo de série ?

**Spécification extraite, sans modification**

```text
Pompe de relevage submersible Baico, série Drafex.

Caractéristiques :
Immersion maximale (m) : 5
Vitesse (tr/min) : 2900
Câble d'alimentation : H05 RNF
Passage de solides : La page annonce un passage de solides de 30 à 40 mm pour la série. Le tableau donne une valeur par modèle.

Variantes extraites :

Pompe de relevage Baico Drafex 40-15 — 230 V monophasé
Phase : MA
Alimentation : 230 V monophasé
Puissance absorbée P1 (kW) : 2,1
Puissance restituée P2 (kW) : 1,5
Puissance (HP) : 2
Intensité (A) : 9
Débit maximal (m³/h) : 39,1
Hauteur maximale (m) : 16,3
Refoulement : 2"
Longueur de câble (m) : 8
Poids (kg) : 21,5
Passage de solides (mm) : 40

Pompe de relevage Baico Drafex 40-15 — 400 V triphasé
Phase : tri
Alimentation : 400 V triphasé
Puissance absorbée P1 (kW) : 2
Puissance restituée P2 (kW) : 1,5
Puissance (HP) : 2
Intensité (A) : 4,8
Débit maximal (m³/h) : 39,1
Hauteur maximale (m) : 16,3
Refoulement : 2"
Longueur de câble (m) : 8
Poids (kg) : 21,5
Passage de solides (mm) : 40
```

## 19. Pompe de relevage Baico Drafex 48-19

- **Statut :** Pending
- **Fabricant :** Baico
- **Modèle / référence :** Pompe de relevage Baico Drafex 48-19 — 400 V triphasé
- **Catégorie :** Pompes de relevage
- **Document et pages :**

  - `assets/source/company-documents/TARIF NF HEAT.pdf — page 9`
  - `assets/source/company-documents/TARIF NF 27 MSJ.pdf — page 5`

- **Écart ou incertitude :**

  - P1 et l'intensité ne sont pas chiffrés dans le tableau technique.
  - Confirmer quel modèle est photographié avant de réutiliser l'image sur une fiche précise.

- **Question :** La puissance absorbée P1 et l'intensité ne sont pas chiffrées. Faut-il les laisser vides, ou l'entreprise peut-elle fournir les valeurs de la documentation fabricant ? Quel modèle est sur la photo de série ?

**Spécification extraite, sans modification**

```text
Pompe de relevage submersible Baico, série Drafex.

Caractéristiques :
Immersion maximale (m) : 5
Vitesse (tr/min) : 2900
Câble d'alimentation : H05 RNF
Passage de solides : La page annonce un passage de solides de 30 à 40 mm pour la série. Le tableau donne une valeur par modèle.

Variantes extraites :

Pompe de relevage Baico Drafex 48-19 — 400 V triphasé
Phase : tri
Alimentation : 400 V triphasé
Puissance absorbée P1 (kW) : non chiffré dans le document
Puissance restituée P2 (kW) : 2,2
Puissance (HP) : 3
Intensité (A) : non chiffré dans le document
Débit maximal (m³/h) : 48
Hauteur maximale (m) : 19,5
Refoulement : 2"/3"
Longueur de câble (m) : 10
Poids (kg) : 35
Passage de solides (mm) : 35
```

## 20. Pompe de relevage Baico Drafex 66-20

- **Statut :** Pending
- **Fabricant :** Baico
- **Modèle / référence :** Pompe de relevage Baico Drafex 66-20 — 400 V triphasé
- **Catégorie :** Pompes de relevage
- **Document et pages :**

  - `assets/source/company-documents/TARIF NF HEAT.pdf — page 9`
  - `assets/source/company-documents/TARIF NF 27 MSJ.pdf — page 5`

- **Écart ou incertitude :**

  - P1 et l'intensité ne sont pas chiffrés dans le tableau technique.
  - Confirmer quel modèle est photographié avant de réutiliser l'image sur une fiche précise.

- **Question :** La puissance absorbée P1 et l'intensité ne sont pas chiffrées. Faut-il les laisser vides, ou l'entreprise peut-elle fournir les valeurs de la documentation fabricant ? Quel modèle est sur la photo de série ?

**Spécification extraite, sans modification**

```text
Pompe de relevage submersible Baico, série Drafex.

Caractéristiques :
Immersion maximale (m) : 5
Vitesse (tr/min) : 2900
Câble d'alimentation : H05 RNF
Passage de solides : La page annonce un passage de solides de 30 à 40 mm pour la série. Le tableau donne une valeur par modèle.

Variantes extraites :

Pompe de relevage Baico Drafex 66-20 — 400 V triphasé
Phase : tri
Alimentation : 400 V triphasé
Puissance absorbée P1 (kW) : non chiffré dans le document
Puissance restituée P2 (kW) : 3,7
Puissance (HP) : 5
Intensité (A) : non chiffré dans le document
Débit maximal (m³/h) : 60
Hauteur maximale (m) : 20
Refoulement : 3"/4"
Longueur de câble (m) : 10
Poids (kg) : 57
Passage de solides (mm) : 50
```

## 21. Pompe de relevage Baico Drafex 78-28

- **Statut :** Pending
- **Fabricant :** Baico
- **Modèle / référence :** Pompe de relevage Baico Drafex 78-28 — 400 V triphasé
- **Catégorie :** Pompes de relevage
- **Document et pages :**

  - `assets/source/company-documents/TARIF NF HEAT.pdf — page 9`
  - `assets/source/company-documents/TARIF NF 27 MSJ.pdf — page 5`

- **Écart ou incertitude :**

  - P1 et l'intensité ne sont pas chiffrés dans le tableau technique.
  - Confirmer quel modèle est photographié avant de réutiliser l'image sur une fiche précise.

- **Question :** La puissance absorbée P1 et l'intensité ne sont pas chiffrées. Faut-il les laisser vides, ou l'entreprise peut-elle fournir les valeurs de la documentation fabricant ? Quel modèle est sur la photo de série ?

**Spécification extraite, sans modification**

```text
Pompe de relevage submersible Baico, série Drafex.

Caractéristiques :
Immersion maximale (m) : 5
Vitesse (tr/min) : 2900
Câble d'alimentation : H05 RNF
Passage de solides : La page annonce un passage de solides de 30 à 40 mm pour la série. Le tableau donne une valeur par modèle.

Variantes extraites :

Pompe de relevage Baico Drafex 78-28 — 400 V triphasé
Phase : tri
Alimentation : 400 V triphasé
Puissance absorbée P1 (kW) : non chiffré dans le document
Puissance restituée P2 (kW) : 5,5
Puissance (HP) : 7,5
Intensité (A) : non chiffré dans le document
Débit maximal (m³/h) : 77
Hauteur maximale (m) : 27,8
Refoulement : 3"/4"
Longueur de câble (m) : 10
Poids (kg) : 63
Passage de solides (mm) : 50
```

## 22. Pompe vide-cave Drenex WQV

- **Statut :** Pending
- **Fabricant :** Drenex
- **Modèle / référence :** WQV450F ; WQV750F ; WQV1100F-2 ; WQV1500F
- **Catégorie :** Pompes de relevage
- **Document et pages :**

  - `assets/source/company-documents/TARIF NF HEAT.pdf — page 10`

- **Écart ou incertitude :**

  - Le document ne donne ni débit ni hauteur de refoulement pour cette série.

- **Question :** Les références WQV450F, WQV750F, WQV1100F-2 et WQV1500F sont-elles exactes ? Le document ne donne ni débit ni hauteur : ces valeurs doivent-elles rester absentes, ou l'entreprise fournit-elle les chiffres officiels ?

**Spécification extraite, sans modification**

```text
Pompe submersible de vide-cave à flotteur, corps décrit en inox et fonte, câble avec prise.

Caractéristiques :
Alimentation : 220 V monophasé
Fréquence (Hz) : 50
Commande : Flotteur
Câble : Avec prise
Applications :
- Caves et sous-sols
- Parkings
- Fosses de relevage
- Eaux chargées
- Vidange de bassins et regards

Variantes extraites :

WQV450F
Modèle : WQV450F
Puissance (kW) : 0,45
Puissance (HP) : 0,6

WQV750F
Modèle : WQV750F
Puissance (kW) : 0,75
Puissance (HP) : 1

WQV1100F-2
Modèle : WQV1100F-2
Puissance (kW) : 1,1
Puissance (HP) : 1,5

WQV1500F
Modèle : WQV1500F
Puissance (kW) : 1,5
Puissance (HP) : 2
```

## 23. Générateur de vapeur STCMOST Steambath

- **Statut :** Pending
- **Fabricant :** STCMOST
- **Modèle / référence :** 4,5 kW, 220 V – 50 Hz monophasé ; 6 kW, 220 V monophasé ; 6 kW, 380 V triphasé ; 9 kW, 220 V monophasé ; 9 kW, 380 V triphasé ; 12 kW, 380 V – 50 Hz triphasé ; 15 kW, 380 V – 50 Hz triphasé — valeurs marquées à confirmer dans le document
- **Catégorie :** Chauffage
- **Document et pages :**

  - `assets/source/company-documents/TARIF NF HEAT.pdf — page 11`

- **Écart ou incertitude :**

  - Le débit de vapeur et le volume conseillé du modèle 15 kW sont marqués comme à confirmer selon la cabine.
  - GENERATEUR A VAPEUR HARVIA.jpg est une autre marque, absente de ces documents.

- **Question :** Les valeurs du modèle 15 kW marquées à confirmer dans le tarif, débit de vapeur 21,3 kg/h et volume conseillé 16–20 m³, sont-elles retenues ? Confirmez que GENERATEUR A VAPEUR STEAM.jpg et GENERATEUR A VAPEUR HARVIA.jpg ne doivent pas illustrer cette série.

**Spécification extraite, sans modification**

```text
Générateur de vapeur pour hammam et spa, avec boîtier digital déporté, buse, sonde et câbles.

Caractéristiques : aucune caractéristique chiffrée extraite.

Variantes extraites :

4,5 kW, 220 V – 50 Hz monophasé
Puissance (kW) : 4,5
Alimentation : 220 V – 50 Hz monophasé
Débit de vapeur (kg/h) : 6
Volume conseillé (m³) : 3,5 – 5,5
Raccord : 1/2"

6 kW, 220 V monophasé
Puissance (kW) : 6
Alimentation : 220 V monophasé
Débit de vapeur (kg/h) : 8,5
Volume conseillé (m³) : 5,5 – 7,5
Raccord : 1/2"

6 kW, 380 V triphasé
Puissance (kW) : 6
Alimentation : 380 V triphasé
Débit de vapeur (kg/h) : 8,5
Volume conseillé (m³) : 5,5 – 7,5
Raccord : 1/2"

9 kW, 220 V monophasé
Puissance (kW) : 9
Alimentation : 220 V monophasé
Débit de vapeur (kg/h) : 12,8
Volume conseillé (m³) : 8 – 11
Raccord : 3/4"

9 kW, 380 V triphasé
Puissance (kW) : 9
Alimentation : 380 V triphasé
Débit de vapeur (kg/h) : 12,8
Volume conseillé (m³) : 8 – 11
Raccord : 3/4"

12 kW, 380 V – 50 Hz triphasé
Puissance (kW) : 12
Alimentation : 380 V – 50 Hz triphasé
Débit de vapeur (kg/h) : 17
Volume conseillé (m³) : 12 – 16
Raccord : 3/4"

15 kW, 380 V – 50 Hz triphasé — valeurs marquées à confirmer dans le document
Puissance (kW) : 15
Alimentation : 380 V – 50 Hz triphasé
Débit de vapeur (kg/h) : 21,3
Volume conseillé (m³) : 16 – 20
Raccord : 3/4"
Le document marque ces valeurs à confirmer. Elles n'ont pas été complétées.
```

## 24. Plaque isolante à plots Ferco Spider

- **Statut :** Pending
- **Fabricant :** Ferco
- **Modèle / référence :** SPIDER 27/19
- **Catégorie :** Chauffage
- **Document et pages :**

  - `assets/source/company-documents/TARIF NF HEAT.pdf — page 13`

- **Écart ou incertitude :**

  - Ne pas associer les photos de plaques de l'archive à la référence Spider sans confirmation.

- **Question :** Les caractéristiques extraites du SPIDER 27/19 sont-elles confirmées ? Confirmez que PLAQUE ISOLANTE.jpg et PLAQUE ISOLANTE 2.jpg ne sont pas des photos de cette plaque, et que LOGOS/LOGO FERCO.webp est un logo, pas une photo produit.

**Spécification extraite, sans modification**

```text
Plaque isolante à plots pour plancher chauffant, tube de 16 mm, pose sans agrafes. Fabrication indiquée en Espagne.

Caractéristiques :
Modèle : SPIDER 27/19
Dimensions (mm) : 1380 × 700
Surface utile (m²) : 0,97
Épaisseur de base (mm) : 19
Épaisseur totale (mm) : 41
Masse volumique (kg/m³) : 27
Conductivité λ (W/m·K) : 0,032
Résistance thermique (m²·K/W) : 0,81
Réaction au feu : Euroclasse E
Tube (mm) : 16
Pas de pose : Pas de pose multiple de 5 cm
Chape : Chape conseillée de 3 cm au-dessus du tube, entraxe 15 cm
Normes :
- UNE EN 12667
- UNE EN 13501
- Marquage CE
Note de quantité : Nombre de plaques = surface à chauffer ÷ 0,97.

Variantes extraites : aucune.
```

## 25. Bande périphérique auto-adhésive

- **Statut :** Pending
- **Fabricant :** Ferco
- **Modèle / référence :** 25 m ; 50 m
- **Catégorie :** Chauffage
- **Document et pages :**

  - `assets/source/company-documents/TARIF NF HEAT.pdf — page 13`

- **Écart ou incertitude :**

  - La marque n'est pas répétée sur la ligne d'accessoire. Elle figure sur la page Ferco Spider.

- **Question :** Cette bande est-elle de marque Ferco, la marque n'étant pas répétée sur la ligne d'accessoire ? Les longueurs 25 m et 50 m sont-elles les deux références à publier ?

**Spécification extraite, sans modification**

```text
Mousse polyéthylène auto-adhésive posée au pied des murs pour absorber la dilatation de la chape. Le document la relie à la norme EN 1264.

Caractéristiques : aucune caractéristique chiffrée extraite.

Variantes extraites :

25 m
Longueur (m) : 25

50 m
Longueur (m) : 50
```

## 26. Liquide anti-tartre pour circuits frigorifiques

- **Statut :** Pending
- **Fabricant :** Astral Chemical
- **Modèle / référence :** Bidon 5 L
- **Catégorie :** Chauffage
- **Document et pages :**

  - `assets/source/company-documents/TARIF NF HEAT.pdf — page 14`

- **Écart ou incertitude :**

  - La page le range avec les liquides techniques. L'usage indiqué est le circuit frigorifique, pas le chauffage.

- **Question :** Le liquide anti-tartre reste-t-il dans la catégorie Chauffage, alors que l'usage écrit est le circuit frigorifique ? La marque Astral Chemical et le bidon de 5 L sont-ils confirmés ?

**Spécification extraite, sans modification**

```text
Produit de traitement décrit pour prévenir et éliminer les dépôts de tartre dans les circuits frigorifiques.

Caractéristiques :
Conditionnement : Bidon 5 L

Variantes extraites : aucune.
```

## 27. Tube PPR Niron PN 20

- **Statut :** Pending
- **Fabricant :** Niron — Nupi Industrie Italiane
- **Modèle / référence :** Ø 20 ; Ø 25 ; Ø 32 ; Ø 40 ; Ø 50 ; Ø 63 ; Ø 75 ; Ø 90 ; Ø 110 ; Ø 125
- **Catégorie :** Tubes et raccords PPR
- **Document et pages :**

  - `assets/source/company-documents/Tarif_Revendeur_PPR_NIRON_Compact.pdf — pages 2, 6`

- **Écart ou incertitude :**

  - TUBE CUIVRE.jpg et RETUBE PLANCHER.jpg ne sont pas des tubes Niron bleu ciel.

- **Question :** La gamme tube PN 20, diamètres 20 à 125, est-elle confirmée ? Confirmez que TUBE CUIVRE.jpg et RETUBE PLANCHER.jpg ne sont pas des tubes Niron.

**Spécification extraite, sans modification**

```text
Tube en polypropylène copolymère random, bleu ciel, PN 20 (SDR 6, S 2,5), assemblé par polyfusion. Vendu au mètre.

Points extraits :
- Dilatation thermique réduite
- Installation silencieuse
- Résistance à l'abrasion
- Résistance au gel et aux hautes températures
- Aucune toxicité

Fabricant cité sur la fiche : Nupi Industrie Italiane

Caractéristiques :
Matière : PP-R
Couleur : Bleu ciel
PN : 20
SDR : 6
Série S : 2,5
Assemblage : Polyfusion
Pression admissible selon la température :
20 °C — 50 ans — 30,9 bar
40 °C — 50 ans — 22 bar
60 °C — 50 ans — 15,5 bar
70 °C — 50 ans — 10,2 bar
80 °C — 25 ans — 7,8 bar
95 °C — 5 ans — 6,2 bar
Note de pression : Eau, coefficient de sécurité 1,25. Valeurs indiquées comme indicatives.
Normes :
- UNI EN ISO 15874
- DIN 8077 / DIN 8078
- ASTM F 2389
- CSA B 137.11
- UNI EN ISO 15494
- RP 01.72 / RP 01.78
- DM 174/2004 (Italie), matériau atoxique
Certifications fabricant :
- ISO 9001
- ISO 14001
- ISO 45001
- EPD (ISO 14025)
- ISCC PLUS
Applications : Eau chaude et froide sanitaire, chauffage, climatisation, circuits hydroniques, immeubles, hôtels, hôpitaux et installations industrielles.
Note de source : Fiche attribuée au catalogue Nupi Industrie Italiane (Niron) 2026.

Variantes extraites :

Ø 20
Diamètre (mm) : 20
Quantité par emballage : 100
Épaisseur (mm) : 3,4
Diamètre intérieur (mm) : 13,2
Masse (kg/m) : 0,17
Contenance (L/m) : 0,16

Ø 25
Diamètre (mm) : 25
Quantité par emballage : 100
Épaisseur (mm) : 4,2
Diamètre intérieur (mm) : 16,6
Masse (kg/m) : 0,27
Contenance (L/m) : 0,25

Ø 32
Diamètre (mm) : 32
Quantité par emballage : 60
Épaisseur (mm) : 5,4
Diamètre intérieur (mm) : 21,2
Masse (kg/m) : 0,43
Contenance (L/m) : 0,42

Ø 40
Diamètre (mm) : 40
Quantité par emballage : 40
Épaisseur (mm) : 6,7
Diamètre intérieur (mm) : 26,6
Masse (kg/m) : 0,66
Contenance (L/m) : 0,56

Ø 50
Diamètre (mm) : 50
Quantité par emballage : 20
Épaisseur (mm) : 8,4
Diamètre intérieur (mm) : 33,2
Masse (kg/m) : 1,03
Contenance (L/m) : 0,87

Ø 63
Diamètre (mm) : 63
Quantité par emballage : 16
Épaisseur (mm) : 10,5
Diamètre intérieur (mm) : 42
Masse (kg/m) : 1,64
Contenance (L/m) : 1,38

Ø 75
Diamètre (mm) : 75
Quantité par emballage : 12
Épaisseur (mm) : 12,5
Diamètre intérieur (mm) : 50
Masse (kg/m) : 2,32
Contenance (L/m) : 1,96

Ø 90
Diamètre (mm) : 90
Quantité par emballage : 8
Épaisseur (mm) : 15
Diamètre intérieur (mm) : 60
Masse (kg/m) : 3,33
Contenance (L/m) : 2,83

Ø 110
Diamètre (mm) : 110
Quantité par emballage : 8
Épaisseur (mm) : 18,4
Diamètre intérieur (mm) : 73,2
Masse (kg/m) : 4,95
Contenance (L/m) : 4,21

Ø 125
Diamètre (mm) : 125
Quantité par emballage : 8
Épaisseur (mm) : 20,8
Diamètre intérieur (mm) : 83,4
Masse (kg/m) : 6,37
Contenance (L/m) : 5,46
```

## 28. Té réduit PPR Niron

- **Statut :** Pending
- **Fabricant :** Niron
- **Modèle / référence :** 25 × 20 ; 32 × 20 ; 32 × 25 ; 40 × 20 ; 40 × 25 ; 40 × 32 ; 50 × 20 ; 50 × 25 ; 50 × 32 ; 50 × 40 ; 63 × 25 ; 63 × 32 ; 63 × 40 ; 63 × 50 ; 75 × 32 ; 75 × 40 ; 75 × 50 ; 75 × 63 ; 90 × 50 ; 90 × 63 ; 90 × 75 ; 110 × 63 ; 110 × 75 ; 110 × 90 ; 125 × 75 ; 125 × 90 ; 125 × 110
- **Catégorie :** Tubes et raccords PPR
- **Document et pages :**

  - `assets/source/company-documents/Tarif_Revendeur_PPR_NIRON_Compact.pdf — page 4`

- **Écart ou incertitude :**

  - La case 90 × 50 est présente dans le tableau, avec une mise en page moins alignée que les autres. La combinaison est à revérifier sur le document.

- **Question :** La combinaison 90 × 50, dont la case est moins alignée que les autres dans le tableau, est-elle une référence à conserver ?

**Spécification extraite, sans modification**

```text
Té réduit. Le grand diamètre est celui de l'entrée et de la sortie ; l'autre est la dérivation.

Caractéristiques : aucune caractéristique chiffrée extraite.

Variantes extraites :

25 × 20
Diamètre principal (mm) : 25
Diamètre de la branche (mm) : 20

32 × 20
Diamètre principal (mm) : 32
Diamètre de la branche (mm) : 20

32 × 25
Diamètre principal (mm) : 32
Diamètre de la branche (mm) : 25

40 × 20
Diamètre principal (mm) : 40
Diamètre de la branche (mm) : 20

40 × 25
Diamètre principal (mm) : 40
Diamètre de la branche (mm) : 25

40 × 32
Diamètre principal (mm) : 40
Diamètre de la branche (mm) : 32

50 × 20
Diamètre principal (mm) : 50
Diamètre de la branche (mm) : 20

50 × 25
Diamètre principal (mm) : 50
Diamètre de la branche (mm) : 25

50 × 32
Diamètre principal (mm) : 50
Diamètre de la branche (mm) : 32

50 × 40
Diamètre principal (mm) : 50
Diamètre de la branche (mm) : 40

63 × 25
Diamètre principal (mm) : 63
Diamètre de la branche (mm) : 25

63 × 32
Diamètre principal (mm) : 63
Diamètre de la branche (mm) : 32

63 × 40
Diamètre principal (mm) : 63
Diamètre de la branche (mm) : 40

63 × 50
Diamètre principal (mm) : 63
Diamètre de la branche (mm) : 50

75 × 32
Diamètre principal (mm) : 75
Diamètre de la branche (mm) : 32

75 × 40
Diamètre principal (mm) : 75
Diamètre de la branche (mm) : 40

75 × 50
Diamètre principal (mm) : 75
Diamètre de la branche (mm) : 50

75 × 63
Diamètre principal (mm) : 75
Diamètre de la branche (mm) : 63

90 × 50
Diamètre principal (mm) : 90
Diamètre de la branche (mm) : 50

90 × 63
Diamètre principal (mm) : 90
Diamètre de la branche (mm) : 63

90 × 75
Diamètre principal (mm) : 90
Diamètre de la branche (mm) : 75

110 × 63
Diamètre principal (mm) : 110
Diamètre de la branche (mm) : 63

110 × 75
Diamètre principal (mm) : 110
Diamètre de la branche (mm) : 75

110 × 90
Diamètre principal (mm) : 110
Diamètre de la branche (mm) : 90

125 × 75
Diamètre principal (mm) : 125
Diamètre de la branche (mm) : 75

125 × 90
Diamètre principal (mm) : 125
Diamètre de la branche (mm) : 90

125 × 110
Diamètre principal (mm) : 125
Diamètre de la branche (mm) : 110
```

## 29. Meuble de salle de bain Nüva

- **Statut :** Pending
- **Fabricant :** NeyaFluid
- **Modèle / référence :** 2305G-80 — Gris mat ; 2305G-60 — Gris mat ; 2305B-80 — Noir mat ; 2305B-60 — Noir mat
- **Catégorie :** Meubles de salle de bain
- **Document et pages :**

  - `assets/source/company-documents/Cayalogue Neyafluid 25-25cm ok.pdf — pages 4, 5, 6, 7`

- **Écart ou incertitude :**

  - L'unité des cotes n'est pas écrite. Ne pas les convertir en cm ou en mm sans confirmation.

- **Question :** Quelle est l'unité des cotes imprimées, notamment 75*60 et 80*50*44 ? Les références 2305G-80, 2305G-60, 2305B-80 et 2305B-60 sont-elles exactes ?

**Spécification extraite, sans modification**

```text
Meuble de salle de bain aux lignes décrites comme épurées, avec miroir LED intégré et tiroirs à fermeture douce.

Points extraits :
- Fermeture douce (soft close)
- Miroir LED avec armoire intégrée
- Tiroir avec compartiments de rangement
- Installation facile

Caractéristiques :
Unité des cotes : Non indiquée dans le document. Les cotes sont reprises telles qu'imprimées.

Variantes extraites :

2305G-80 — Gris mat
Référence : 2305G-80
Finition : Gris mat
Largeur indiquée : 80
Armoire miroir (cote imprimée) : 75*60
Meuble (cote imprimée) : 80*50*44

2305G-60 — Gris mat
Référence : 2305G-60
Finition : Gris mat
Largeur indiquée : 60
Armoire miroir (cote imprimée) : 55*60
Meuble (cote imprimée) : 60*50*44

2305B-80 — Noir mat
Référence : 2305B-80
Finition : Noir mat
Largeur indiquée : 80
Armoire miroir (cote imprimée) : 75*60
Meuble (cote imprimée) : 80*50*44

2305B-60 — Noir mat
Référence : 2305B-60
Finition : Noir mat
Largeur indiquée : 60
Armoire miroir (cote imprimée) : 55*60
Meuble (cote imprimée) : 60*50*44
```

## 30. Meuble de salle de bain Neyo

- **Statut :** Pending
- **Fabricant :** NeyaFluid
- **Modèle / référence :** 02B-80 — Noir mat ; 02B-60 — Noir mat ; 02W-80 — Blanc mat ; 02W-60 — Blanc mat
- **Catégorie :** Meubles de salle de bain
- **Document et pages :**

  - `assets/source/company-documents/Cayalogue Neyafluid 25-25cm ok.pdf — pages 8, 9, 10, 11`

- **Écart ou incertitude :**

  - L'unité des cotes n'est pas écrite.

- **Question :** Quelle est l'unité des cotes imprimées ? Les références 02B-80, 02B-60, 02W-80 et 02W-60, finitions noir mat et blanc mat, sont-elles exactes ?

**Spécification extraite, sans modification**

```text
Meuble suspendu décrit comme sobre, avec miroir lumineux et rangements.

Points extraits :
- Fermeture douce (soft close)
- Miroir LED avec armoire intégrée
- Tiroir avec compartiments de rangement
- Installation facile

Caractéristiques :
Unité des cotes : Non indiquée dans le document. Les cotes sont reprises telles qu'imprimées.

Variantes extraites :

02B-80 — Noir mat
Référence : 02B-80
Finition : Noir mat
Largeur indiquée : 80
Armoire miroir (cote imprimée) : 77*70
Meuble (cote imprimée) : 80*47*44

02B-60 — Noir mat
Référence : 02B-60
Finition : Noir mat
Largeur indiquée : 60
Armoire miroir (cote imprimée) : 56*70
Meuble (cote imprimée) : 60*47*44

02W-80 — Blanc mat
Référence : 02W-80
Finition : Blanc mat
Largeur indiquée : 80
Armoire miroir (cote imprimée) : 77*70
Meuble (cote imprimée) : 80*47*44

02W-60 — Blanc mat
Référence : 02W-60
Finition : Blanc mat
Largeur indiquée : 60
Armoire miroir (cote imprimée) : 56*70
Meuble (cote imprimée) : 60*47*44
```

## 31. Meuble de salle de bain Luméa

- **Statut :** Pending
- **Fabricant :** NeyaFluid
- **Modèle / référence :** 6605-80 — Crème ; 6605-60 — Crème
- **Catégorie :** Meubles de salle de bain
- **Document et pages :**

  - `assets/source/company-documents/Cayalogue Neyafluid 25-25cm ok.pdf — pages 12, 13`

- **Écart ou incertitude :**

  - L'unité des cotes n'est pas écrite. Une seule finition est décrite : crème.

- **Question :** Quelle est l'unité des cotes imprimées ? La seule finition extraite, crème, avec les références 6605-80 et 6605-60, est-elle exacte ?

**Spécification extraite, sans modification**

```text
Meuble suspendu couleur crème, avec éclairage LED intégré et rangements.

Points extraits :
- Fermeture douce (soft close)
- Miroir LED avec armoire intégrée
- Tiroir avec compartiments de rangement
- Installation facile

Caractéristiques :
Unité des cotes : Non indiquée dans le document. Les cotes sont reprises telles qu'imprimées.

Variantes extraites :

6605-80 — Crème
Référence : 6605-80
Finition : Crème
Largeur indiquée : 80
Armoire miroir (cote imprimée) : 75*68
Meuble (cote imprimée) : 80*47*44

6605-60 — Crème
Référence : 6605-60
Finition : Crème
Largeur indiquée : 60
Armoire miroir (cote imprimée) : 55*68
Meuble (cote imprimée) : 60*47*44
```
