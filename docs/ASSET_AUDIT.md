# Audit des visuels NeyaFluid

Date : 2 décembre 2026. Audit seulement : aucun fichier source n'a été renommé, modifié ou copié dans `public/`.

Inventaire détaillé : [`asset-inventory.json`](asset-inventory.json).
Planches de contact : [`audit/contact-sheets/`](audit/contact-sheets/).

## Résultat

| Élément | Nombre |
| --- | ---: |
| Fichiers image dans l'arborescence extraite | 65 |
| Images dans les dossiers produit | 54 |
| Images produit ouvrables sans erreur | 48 |
| Fichiers produit vides | 5 |
| PNG produit tronqué | 1 |
| Fichiers dans `LOGOS` | 11 |
| Logos fabricant | 10 |
| Photo produit rangée par erreur dans `LOGOS` | 1 |
| Logo NeyaFluid | Aucun |

Les 54 images produit se répartissent ainsi :

| Dossier | Images |
| --- | ---: |
| BALLON | 15 |
| POMPES | 17 |
| CHAUFFAGE | 10 |
| CHAUDIERE | 4 |
| CLIMATISATION | 4 |
| POMPE A CHALEUR | 4 |

Formats lus : JPEG, PNG, WebP. Aucun format inexploitable sur le web parmi les fichiers ouvrables. Le logo Lowara est un JPEG CMYK : il s'affiche après conversion, mais il devra être converti avant mise en ligne.

## Source contrôlée

- Dossier : `assets/source/BANK OF PICTURE/`
- Archive : `assets/source/BANK OF PICTURE.rar` (RAR5, 13 813 412 octets, 65 membres)
- Les 65 noms de l'archive correspondent aux 65 fichiers extraits.
- `unar` 1.10.8 relit les membres sains et échoue sur les six membres déjà vides ou tronqués sur le disque.
- 7-Zip 25.01 ne décode pas la méthode de compression RAR5 de la plupart des membres. Il a seulement servi à lister l'archive.
- Réextraire cette archive ne réparera pas les six fichiers. Il faut une autre source.

Les cinq fichiers vides font 0 octet. Ils partagent le hash d'un fichier vide, ce qui n'est pas un doublon d'image.

## Logo de l'entreprise

Aucun logo NeyaFluid n'a été identifié. Aucun nom de fichier ne contient Neya ou NeyaFluid. Les fichiers de `LOGOS` sont des marques fabricant, plus une photo d'appareil Domusa mal nommée. Ce badge Domusa n'est pas le logo de l'entreprise.

## Logos fabricant

| Fichier | Fabricant | Remarque |
| --- | --- | --- |
| `AQUASTRONG LOGO.JPG` | Aquastrong | Logo lisible. |
| `ARISTON LOGO.png` | Ariston | Logo sur fond vert, non détouré. |
| `COMAP LOGO.jpg` | Comap | Aucun produit Comap dans le lot. |
| `LOGO DAB.png` | DAB | Logo DAB Water Technology. |
| `LOGO DOMUSA.png` | Domusa Teknik | Logo large avec transparence. |
| `LOGO FERCO.webp` | Ferco | Seul WebP du lot. Aucun produit Ferco. |
| `LOGO REFLEX.png` | Reflex | Fond blanc opaque. |
| `LOGO WILO.png` | Wilo | Fond transparent. |
| `LOWARA LOGO.jpg` | Lowara | JPEG CMYK, 4050×786. Aucun produit Lowara. |
| `UNMAK LOGO.png` | Unmak | Logo Ünmak. |

`DOMUSA LOGO.jpg` n'est pas un logo. C'est la photo d'un appareil Domusa. Le titre proposé est **Appareil Domusa**. Aucun modèle n'est lisible.

Logos sans produit correspondant : Comap, Ferco, Lowara.

Produits dont le fabricant n'a pas de logo dans le lot : Bosch, Carrier, Cordivari, Elbi, Harvia, Hitachi, Midea, Polytropic, Sime, Sonne Aktion, Stiebel Eltron, Systemair.

## Images produit

Le modèle n'est indiqué que lorsqu'il est dans le nom de fichier. S'il n'a pas pu être vérifié sur l'image, la colonne le signale. Aucune caractéristique technique n'a été ajoutée.

### BALLON (15)

| Fichier d'origine | Titre français proposé | Fabricant | Modèle | État |
| --- | --- | --- | --- | --- |
| `BALLON CORDIVARI.jpg` | Ballon Cordivari | Cordivari | — | Lisible, 1280×900 JPEG |
| `BALLON ELBI -BST.jpg` | Ballon Elbi BST | Elbi | BST, nom de fichier seulement | Vide, archive illisible |
| `BALLON ELBI BSV.jpg` | Ballon Elbi BSV | Elbi | BSV, nom de fichier seulement | Vide, archive illisible |
| `BALLON TAMPON UNMAK.jpg` | Ballon tampon Unmak | Unmak | — | Lisible, 1920×890 JPEG |
| `BALLON UNMAK SIMPLE ECHANGEUR.jpg` | Ballon Unmak à simple échangeur | Unmak | — | Lisible, 1920×894 JPEG |
| `BALLON UNMAK.jpg` | Ballon Unmak | Unmak | — | Lisible, 1920×890 JPEG |
| `CHAUFFE EAU ELECTRIQUE - ARISTON.jpg` | Chauffe-eau électrique Ariston | Ariston | — | Lisible, 800×800 JPEG |
| `CHAUFFE EAU ELECTRIQUE - BOSH.jpg` | Chauffe-eau électrique Bosch | Bosch, lu sur l'image | — | Lisible. Le fichier écrit BOSH. |
| `CHAUFFE EAU INSTANTANÉ ELEC - BOSH.jpg` | Chauffe-eau instantané électrique Bosch | Bosch, lu sur l'image | — | Lisible. Le fichier écrit BOSH. |
| `CHAUFFE EAU INSTANTANÉ ELEC - STEIBLE.jpg` | Chauffe-eau instantané électrique Stiebel Eltron | Stiebel Eltron, lu sur l'image | — | Lisible. Le fichier écrit STEIBLE. |
| `CHAUFFE EAU SOLAIRE SONNE AKTION.jpg` | Chauffe-eau solaire Sonne Aktion | Sonne Aktion | — | Lisible, 600×600 JPEG |
| `PLAQUE SOLAIRE -SONNE AKTION-.jpg` | Capteur solaire Sonne Aktion | Sonne Aktion, nom de fichier | — | Lisible, 1000×1000 JPEG |
| `PRESSOMAT REFLEX.JPG` | Pressomat Reflex | Reflex, nom de fichier | — | Vide, archive illisible |
| `PRESSOMAT REFLEX.png` | Vase d'expansion Reflex | Reflex | — | Lisible, mais le visuel est un vase bleu, pas un pressomat |
| `VASE D'EXPANSION REFLEX.png` | Vase d'expansion Reflex | Reflex | — | Lisible, vase blanc, 640×905 PNG |

Les ballons Unmak et Cordivari partagent une mise en page de catalogue. Ce ne sont pas les mêmes photos.

### POMPES (17)

| Fichier d'origine | Titre français proposé | Fabricant | Modèle | État |
| --- | --- | --- | --- | --- |
| `61zEcNKGQEL._AC_SL1024_.jpg` | Outil de nivellement de carrelage | Inconnu | — | Lisible, mais ce n'est pas une pompe |
| `CIRCULATEUR VENTILE DAB -ALP800.jpg` | Circulateur ventilé DAB ALP 800 | DAB | ALP800, nom de fichier | Lisible, 500×420 JPEG |
| `CIRCULATEUR VENTILE WILO -DPL.jpg` | Circulateur ventilé Wilo DPL | Wilo | DPL, nom de fichier | Lisible, 566×800 JPEG |
| `CIRCULATEUR VENTILE WILO- IPL.jpg` | Circulateur ventilé Wilo IPL | Wilo | IPL, nom de fichier | Lisible, 566×800 JPEG |
| `POMPE CIRCULATEUR DAB A.jpg` | Circulateur DAB A | DAB | A, nom de fichier | Lisible, 2347×2427 JPEG |
| `POMPE CIRCULATEUR DAB D.jpg` | Circulateur double DAB D | DAB | D, nom de fichier | Lisible, 2400×1934 JPEG |
| `POMPE CIRCULATEUR WILO -TOPSD.jpg` | Circulateur Wilo TOP-SD | Wilo | TOPSD, nom de fichier | Lisible, circulateur double à bride |
| `POMPE CIRCULATEUR WILO -TOPZ.jpg` | Circulateur Wilo TOP-Z | Wilo | TOPZ, nom de fichier | Lisible. Presque la même photo que le fichier TOP-S. |
| `POMPE CIRCULATEUR WILO TOPS BRIDE.jpg` | Circulateur Wilo TOP-S à bride | Wilo | TOPS, nom de fichier | Vide, archive illisible |
| `POMPE CIRCULATEUR WILO TOPS.jpg` | Circulateur Wilo TOP-S | Wilo | TOPS, nom de fichier | Lisible. Presque la même photo que le fichier TOP-Z. |
| `POMPE RELEVAGE AQUASTRONG.jpg` | Pompe de relevage Aquastrong | Aquastrong | — | Lisible, 1368×1500 JPEG |
| `POMPE RELEVAGE BAICO- DRAFEX.jpg` | Pompe de relevage | Non attribué | — | Lisible. BAICO et DRAFEX ne sont pas lisibles sur l'image. |
| `POMPE RELEVAGE DAB FEKA VS.jpg` | Pompe de relevage DAB Feka VS | DAB | FEKA VS, nom de fichier | Lisible, 498×495 JPEG |
| `POMPE VERTICALE AQUASTRONG -.JPG` | Pompe verticale Aquastrong | Aquastrong | Absent | Lisible. Le nom se termine par un tiret. |
| `POMPE VERTICALE DAB NKV.jpg` | Pompe verticale DAB NKV | DAB | NKV, nom de fichier | Vide, archive illisible |
| `POMPE VERTICALE WILO -HELIX.jpg` | Pompe verticale Wilo Helix | Wilo | HELIX, nom de fichier | Lisible, 474×800 JPEG |
| `SURPRESSEUR DAB ESYBOX.jpg` | Surpresseur DAB Esybox | DAB | ESYBOX, nom de fichier | Lisible, 400×400 JPEG |

`POMPE CIRCULATEUR WILO TOPS.jpg` et `POMPE CIRCULATEUR WILO -TOPZ.jpg` ont le même cadrage et 800×600 pixels. Ils ne sont pas identiques octet pour octet : le raccord fileté n'a pas la même couleur. Les deux noms de modèle ne peuvent pas être confirmés par cette seule paire. Il faut les faire valider avant publication.

### CHAUFFAGE (10)

| Fichier d'origine | Titre français proposé | Fabricant | Modèle | État |
| --- | --- | --- | --- | --- |
| `CHAUDIERE ELECTRIQUE UNMAK.jpg` | Chaudière électrique Unmak | Unmak | — | Lisible. Classée dans CHAUFFAGE, pas dans CHAUDIERE. |
| `COFFRET POUR CHAUFFAGE.jpg` | Coffret pour chauffage | Inconnu | — | Lisible, 1000×1000 JPEG |
| `COLLECTEUR CHAUFFAGE.jpg` | Collecteur de chauffage | Inconnu | — | Lisible, 381×492 JPEG |
| `GENERATEUR A VAPEUR HARVIA.jpg` | Générateur de vapeur Harvia | Harvia | — | Lisible, 400×400 JPEG |
| `GENERATEUR A VAPEUR STEAM.jpg` | Générateur de vapeur | Non attribué | — | Lisible. STEAM n'est pas une marque confirmée. |
| `PLAQUE ISOLANTE.jpg` | Plaque isolante pour plancher chauffant | Inconnu | — | Lisible. Vue différente du fichier « 2 ». |
| `PLAQUE ISOLANTE 2.jpg` | Plaque isolante pour plancher chauffant, vue de pose | Inconnu | — | Lisible. Le 2 distingue le fichier, ce n'est pas un modèle. |
| `PLAQUE LIEGE.jpg` | Plaque de liège | Inconnu | — | Lisible, 1200×576 JPEG |
| `RETUBE PLANCHER.jpg` | Tube pour plancher chauffant | Non attribué | — | Lisible. RETUBE n'est pas lisible comme marque. |
| `TUBE CUIVRE.jpg` | Tube cuivre | Inconnu | — | Lisible, 2024×1317 JPEG |

### CHAUDIERE (4)

| Fichier d'origine | Titre français proposé | Fabricant | Modèle | État |
| --- | --- | --- | --- | --- |
| `CHAUDIERE BIOMASS UNMAK.jpg` | Chaudière biomasse Unmak | Unmak | — | Lisible. Deux chaudières bleues. |
| `CHAUDIERE BIOMASS 2 UNMAK.jpg` | Chaudière biomasse Unmak, second visuel | Unmak | — | Lisible. Une chaudière rouge, photo distincte. |
| `CHAUDIERE GAZ -ARISTON.jpeg` | Chaudière gaz Ariston | Ariston | — | Lisible, 695×825 JPEG |
| `chaudire-go-25kw-sime.png` | Chaudière Sime GO | Sime | GO, fichier et image | Lisible, 700×700 PNG. « 25kw » n'est pas lisible sur l'image. |

### CLIMATISATION (4)

| Fichier d'origine | Titre français proposé | Fabricant | Modèle | État |
| --- | --- | --- | --- | --- |
| `CASETTE CLIM MIDEA.jpg` | Cassette de climatisation Midea | Midea | — | Lisible. Le fichier écrit CASETTE. |
| `GAINABLE CARRIER.jpg` | Climatiseur gainable Carrier | Carrier | — | Lisible, 1000×1000 JPEG |
| `GAINABLE MIDEA.png` | Climatiseur gainable Midea | Midea | — | Lisible, 1200×1200 PNG |
| `PAC BOUCLE D'EAU SYSTEMAIR.png` | Pompe à chaleur boucle d'eau Systemair | Systemair | — | Tronqué. Voir plus bas. |

### POMPE A CHALEUR (4)

| Fichier d'origine | Titre français proposé | Fabricant | Modèle | État |
| --- | --- | --- | --- | --- |
| `PAC DOMUSA.jpg` | Pompe à chaleur Domusa | Domusa | — | Lisible, 1400×1260 JPEG |
| `PAC HITACHI.png` | Pompe à chaleur Hitachi | Hitachi | — | Lisible, seulement 679×368 PNG |
| `PAC MIDEA.jpg` | Pompe à chaleur Midea | Midea | — | Lisible, 640×640 JPEG |
| `PAC PISCINE Polytropic.png` | Pompe à chaleur de piscine Polytropic | Polytropic | — | Lisible, 1000×1000 PNG |

## Fichiers manquants ou douteux

### Illisibles dans le dossier et dans l'archive

| Fichier | Taille extraite | Taille annoncée par l'archive |
| --- | ---: | ---: |
| `BALLON/BALLON ELBI -BST.jpg` | 0 | 102 413 |
| `BALLON/BALLON ELBI BSV.jpg` | 0 | 96 494 |
| `BALLON/PRESSOMAT REFLEX.JPG` | 0 | 18 891 |
| `POMPES/POMPE CIRCULATEUR WILO TOPS BRIDE.jpg` | 0 | 189 865 |
| `POMPES/POMPE VERTICALE DAB NKV.jpg` | 0 | 66 489 |
| `CLIMATISATION/PAC BOUCLE D'EAU SYSTEMAIR.png` | 6 553 600 | 6 722 090 |

Le PNG Systemair a un en-tête annonçant 3500×2525 en RGBA, mais il n'a pas de fin de fichier. La lecture stricte échoue. Une lecture tolérante montre une unité Systemair dont le bas de fichier est incomplet. Ce fichier ne doit pas être publié en l'état.

`PRESSOMAT REFLEX.png` ne remplace pas le JPG vide : le PNG montre un vase d'expansion bleu.

### Sujet, nom ou classement à confirmer

- `61zEcNKGQEL._AC_SL1024_.jpg` est un outil de pose de carrelage rangé dans `POMPES`.
- `DOMUSA LOGO.jpg` est une photo d'appareil, pas un logo.
- `PRESSOMAT REFLEX.png` est nommé pressomat et montre un vase.
- `POMPE RELEVAGE BAICO- DRAFEX.jpg` : deux jetons de marque, aucun lisible sur la photo.
- `GENERATEUR A VAPEUR STEAM.jpg` : pas de fabricant confirmé.
- `RETUBE PLANCHER.jpg` : le mot RETUBE n'est pas une marque lisible.
- `POMPE VERTICALE AQUASTRONG -.JPG` : modèle absent, tiret final.
- `CHAUDIERE ELECTRIQUE UNMAK.jpg` est dans `CHAUFFAGE`.
- Le chauffe-eau solaire et le capteur Sonne Aktion sont dans `BALLON`.
- La PAC Systemair est dans `CLIMATISATION`, les autres pompes à chaleur sont dans `POMPE A CHALEUR`.
- Orthographe des fichiers : BOSH, STEIBLE, CASETTE, chaudire.
- `chaudire-go-25kw-sime.png` : la puissance indiquée dans le nom n'est pas visible sur la photo.
- Les fichiers Wilo TOP-S et TOP-Z sont à faire confirmer avant de publier les deux modèles.
- `PLAQUE ISOLANTE.jpg` et `PLAQUE ISOLANTE 2.jpg` sont deux photos, pas un doublon.
- `CHAUDIERE BIOMASS UNMAK.jpg` et `CHAUDIERE BIOMASS 2 UNMAK.jpg` sont deux photos, pas un doublon. Le 2 n'est pas un numéro de modèle.

Aucun doublon exact n'a été trouvé parmi les fichiers non vides.

## Prochaine étape recommandée

Demander au client les six fichiers de remplacement, le logo NeyaFluid, et une confirmation des visuels douteux listés ci-dessus. Ne pas normaliser les noms ni copier les images dans `public/` avant ces réponses.
