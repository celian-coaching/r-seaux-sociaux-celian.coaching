# Grille : les 3 posts épinglés

Trois images 1080 x 1350 (4:5) qui, côte à côte en haut du profil, forment une seule bannière.
Version épurée choisie par Célian : fond orange avec le motif de pictos (logo, éclair, flèche)
et un grand logo blanc centré, qui déborde un peu sur l'image de gauche et un peu sur celle de droite.
Pas de texte.

| Fichier | Place sur la grille |
|---|---|
| `post-1.png` | gauche |
| `post-2.png` | milieu |
| `post-3.png` | droite |

L'ancienne version avec texte (Qui suis-je, logo, Lyon) est dans `version-texte/`.

- `apercu-grille.png` : rendu sur la grille du profil (recadrage 3:4, avec les séparations).
- `banniere-complete.png` : l'image entière avant découpe.

La grille du profil affiche les posts en 3:4 et coupe 34 px à gauche et à droite de chaque image.
La découpe en tient compte, donc la bannière se raccorde sur la grille.
Publier les images telles quelles, sans recadrer dans Instagram.

Regénérer : `node .claude/instagram/grille-epingles/source/render.js .claude/instagram/grille-epingles grille-epure.html`
(version avec texte : `source/grille.html`, sans le dernier argument).

## Version couvertures de reels (9:16)

Dossier `reels-9x16/` : `couverture-1.png` (gauche), `couverture-2.png` (milieu), `couverture-3.png` (droite),
en 1080 x 1920. Même design épuré. La grille du profil montre le centre 3:4 de chaque couverture
(1080 x 1440), et le logo se raccorde sur cette zone. Dans Insta, garder le cadrage de la grille centré.
Aperçus : `apercu-grille.png` (rendu sur le profil) et `apercu-9x16.png` (couvertures entières).

Regénérer : `node .claude/instagram/grille-epingles/source/render-reels.js`.
