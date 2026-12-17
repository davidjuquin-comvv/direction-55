# Direction 55

Site : **https://direction55.fr** (l'ancienne adresse davidjuquin-comvv.github.io/direction-55 y renvoie automatiquement).

Quiz sur l'élection présidentielle : la route du 55, rue du Faubourg-Saint-Honoré (l'adresse de l'Élysée).

- **Partie défi** : une partie rapide (« Les présidents » ou « Spécial 2027 »), puis un lien de défi à envoyer à ses amis.
- **Mode solo** : 10 niveaux, 3 vies par niveau, d'électeur à président, avec un album de cartes candidats.
- **Préparer mon vote** : inscription, procuration, pièce d'identité, bureau de vote (sources : service-public.fr, info.gouv.fr).

Page unique : `index.html` (HTML, CSS et JavaScript, sans dépendance). La progression reste dans le navigateur (`localStorage`).

Uniquement des faits vérifiables. Les personnalités 2027 sont celles annoncées par la presse en décembre 2026 ; la liste officielle sera publiée par le Conseil constitutionnel.

## Musique

La Marseillaise (Rouget de Lisle, 1792), jouée par la fanfare de l'US Navy (United States Navy Band). Enregistrement du domaine public : [La_Marseillaise.ogg sur Wikimedia Commons](https://commons.wikimedia.org/wiki/File:La_Marseillaise.ogg).

- `sons/marseillaise-intro.mp3` : les 8 premières secondes, sur l'écran d'ouverture.
- `sons/marseillaise-finale.mp3` : les 21 premières secondes, sur l'écran de victoire.

Si un fichier ne se charge pas, le navigateur joue la mélodie en cuivres synthétiques (Web Audio).

## Crédits photos

Les portraits de `portraits/` sont des versions détourées et retouchées en effet crayon de photos de Wikimedia Commons. Chaque portrait garde la licence de sa photo d'origine (même licence pour les CC BY-SA).

| Personnalité | Photo | Licence | Source |
|---|---|---|---|
| Nathalie Arthaud | Kokluts | CC BY-SA 4.0 | [original](https://commons.wikimedia.org/wiki/File%3ANathalie_Arthaud_%28LO%29_19-05-2024_%28cropped%29.jpg) |
| Gabriel Attal | Ismail Aissoub | CC BY-SA 4.0 | [original](https://commons.wikimedia.org/wiki/File%3AGabriel_Attal_2025_%283x4_cropped%29.jpg) |
| Delphine Batho | DeuxSevres79 | CC BY-SA 4.0 | [original](https://commons.wikimedia.org/wiki/File%3ADelphine_Batho_%28cropped%29.png) |
| Xavier Bertrand | Claudio Centonze / European Union, 2025 / EC - Audiovisual Service | CC BY 4.0 | [original](https://commons.wikimedia.org/wiki/File%3AXavier_Bertrand_-_2025_%28cropped%29.jpg) |
| Juan Branco | Lamiot | CC BY-SA 4.0 | [original](https://commons.wikimedia.org/wiki/File%3AJuan_Branco_dec_2019_face_face_ex_Dir_DGSE_Alain_Juillet_CC_BY_SA.png) |
| Bernard Cazeneuve | Jérémy Barande | CC BY-SA 2.0 | [original](https://commons.wikimedia.org/wiki/File%3ABernard_Cazeneuve%2C_%2842399145362%29_%28cropped%29.jpg) |
| Nicolas Dupont-Aignan | Debout la France | CC BY-SA 4.0 | [original](https://commons.wikimedia.org/wiki/File%3ANicolas_Dupont-Aignan%2C_homme_politique_fran%C3%A7ais.jpg) |
| Raphaël Glucksmann | Port!mimi!able | CC BY-SA 4.0 | [original](https://commons.wikimedia.org/wiki/File%3AGlucksmann_2026_cropped.jpg) |
| Anasse Kazib | PabloMorao27 | CC BY-SA 4.0 | [original](https://commons.wikimedia.org/wiki/File%3AAnasse_Kazib%2C_d%C3%A9cembre_2021_%28cropped%29.jpg) |
| Francis Lalanne | Thomas Bresson | CC BY 4.0 | [original](https://commons.wikimedia.org/wiki/File%3ALalanne_2021_%28cropped%29.jpg) |
| Marine Le Pen | Vox España | CC0 | [original](https://commons.wikimedia.org/wiki/File%3AMarine_Le_Pen_2025_%28cropped%29.jpg) |
| David Lisnard | Grégor Sauvagère | CC BY-SA 4.0 | [original](https://commons.wikimedia.org/wiki/File%3ADavid_Lisnard_en_2026_%28cropped%29.jpg) |
| Jean-Luc Mélenchon | jlm2017.fr | CC BY 4.0 | [original](https://commons.wikimedia.org/wiki/File%3AJean_Luc_M%C3%A9lenchon_en_mai_2026-_55261894422_%28cropped%29.jpg) |
| Édouard Philippe | Jacques Paquier | CC BY 2.0 | [original](https://commons.wikimedia.org/wiki/File%3A%C3%89douard_Philippe_2019_%28cropped%29.jpg) |
| Florian Philippot | Gauthier Bouchet | CC BY-SA 3.0 | [original](https://commons.wikimedia.org/wiki/File%3APhilippot-150912_%28cropped%29.JPG) |
| Bruno Retailleau | Thomas Bresson | CC BY 4.0 | [original](https://commons.wikimedia.org/wiki/File%3A2025-03-24_19-25-29_BRetailleau-Belfort_%28cropped%29.jpg) |
| Teddy Riner | Georges Biard | CC BY-SA 3.0 | [original](https://commons.wikimedia.org/wiki/File%3ATeddy_Riner_JO_2012_%28cropped%29.jpg) |
| Fabien Roussel | NakaraZn Zouhaïr NAKARA | CC BY-SA 4.0 | [original](https://commons.wikimedia.org/wiki/File%3AFabien_Roussel_2022_%28cropped%29.jpg) |
| Dominique de Villepin | Nicolas Richoffer | CC BY-SA 4.0 | [original](https://commons.wikimedia.org/wiki/File%3ADominique_de_Villepin_2010.jpg) |
| Éric Zemmour | Anh De France | CC0 | [original](https://commons.wikimedia.org/wiki/File%3APortrait_d%27%C3%89ric_Zemmour%2C_avril_2022_%28cropped%29.jpg) |

## Jeu en salle

Les parties à plusieurs passent par le relais MQTT public broker.emqx.io, avec la bibliothèque [MQTT.js](https://github.com/mqttjs/MQTT.js) 5.10.4 (licence MIT), copiée dans `lib/mqtt.min.js`.

## Polices

Archivo, Inter, Lilita One et Nunito (Google Fonts), sous licence SIL Open Font License 1.1, hébergées avec le jeu dans `fonts/`.
