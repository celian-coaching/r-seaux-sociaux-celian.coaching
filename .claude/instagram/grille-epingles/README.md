# Grille : les 3 posts épinglés

Trois images 1080 x 1350 (4:5) qui, côte à côte en haut du profil, forment une seule bannière.
Style de la bannière LinkedIn (`linkedin/banniere-finale.png`), adapté à Insta et au « tu ».

| Fichier | Place sur la grille | Contenu |
|---|---|---|
| `post-1.png` | gauche | Qui suis-je ? · Célian · coach sportif diplômé STAPS |
| `post-2.png` | milieu | Logo CD Coaching · Coach sportif · à domicile & au parc |
| `post-3.png` | droite | Lyon et alentours · solo ou small group · Écris-moi « GO » |

- `apercu-grille.png` : rendu sur la grille du profil (recadrage 3:4, avec les séparations).
- `banniere-complete.png` : l'image entière avant découpe.

La grille du profil affiche les posts en 3:4 et coupe 34 px à gauche et à droite de chaque image.
La découpe en tient compte, donc la bannière se raccorde sur la grille.
Publier les images telles quelles, sans recadrer dans Instagram.

Regénérer : `node .claude/instagram/grille-epingles/source/render.js` (texte dans `source/grille.html`).
