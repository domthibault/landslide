# LANDSLIDE

Portfolio du collectif artistique réunissant Vivian Li, David Piazza et Dominic Thibault. HTML et CSS sans compilation ni dépendance installée. Les vidéos intégrées nécessiteront une connexion à YouTube.

## Aperçu local

Avec Python 3, depuis le dossier du dépôt :

```sh
python3 -m http.server 8000
```

Ouvrir http://localhost:8000. Arrêter avec Ctrl+C. Tout serveur HTTP statique convient aussi.

## GitHub Pages

Pousser les fichiers sur GitHub, puis dans **Settings → Pages**, sélectionner **Deploy from a branch**, la branche à publier et **/ (root)**. Les chemins relatifs permettent un hébergement sous `/landslide/`. `.nojekyll` permet de servir les fichiers statiques directement.

## Contenu et vidéos

`index.html` présente Playful Data, puis les trois membres. Le projet met en vedette l’extrait 2, suivi des extraits 1, 3 et 4. Les affiches locales sont des versions WebP des miniatures YouTube. `project-videos.js` charge le lecteur au clic. Chaque affiche et chaque légende pointent vers l’extrait sur YouTube, y compris lorsque JavaScript est désactivé.

Pour modifier un extrait du projet, mettre à jour les deux liens YouTube, l’affiche et la légende dans son `<figure>`. Pour ajouter une vidéo au profil d’un membre, utiliser une iframe avec l’identifiant de la vidéo et un titre descriptif.

```html
<iframe
  src="https://www.youtube-nocookie.com/embed/IDENTIFIANT_VIDEO"
  title="Titre du projet — extrait vidéo"
  loading="lazy"
  allow="encrypted-media; picture-in-picture; fullscreen"
  allowfullscreen
  referrerpolicy="strict-origin-when-cross-origin"
></iframe>
```

Utiliser une URL `/embed/…` comme source de l’iframe. La lecture des extraits de Playful Data démarre à l’activation de l’affiche.

## Style et débogage

- `styles.css` contient la palette, la typographie et les mises en page selon la largeur. Le trio affiche des profils empilés sur mobile, des bios à côté des médias à partir de 700 px et trois colonnes à partir de 1 100 px.
- Style absent : vérifier la requête `styles.css` dans le panneau Network du navigateur et la casse du nom de fichier.
- Vidéo indisponible : vérifier son identifiant, sa visibilité et l’autorisation d’intégration définie par son propriétaire.
- Publication absente ou ancienne : vérifier Actions et la branche choisie dans Pages.

À vérifier manuellement : apparence mobile et bureau, navigation au clavier, lecture des vidéos une fois ajoutées et URL finale GitHub Pages.

## Police

Lato est la police du site, incluse dans `assets/fonts/lato-regular.woff2` (400) et `assets/fonts/lato-bold.woff2` (700), sous licence SIL Open Font License (voir `assets/fonts/lato-OFL.txt`). Source : https://github.com/google/fonts/tree/main/ofl/lato. Elle est chargée localement via `@font-face`, sans requête à Google Fonts ni installation par les visiteurs. Arial et sans-serif servent de repli.

## Photo du trio

Le navigateur choisit une version WebP du portrait parmi les largeurs de 480, 960, 1 440 et 2 400 pixels. `assets/images/landslide-trio.jpg` (2 400 × 1 600 pixels) sert de repli. Le cadre au ratio 15:7 a une hauteur maximale sur grand écran pour donner plus de place à la présentation. Pour remplacer le portrait, mettre à jour les variantes, le chemin de repli, les dimensions et le texte alternatif dans `index.html`.

### Erreur YouTube 153

Ne pas tester les vidéos en ouvrant directement `index.html` en `file://`. YouTube exige un en-tête HTTP Referer : utiliser le serveur local ci-dessus ou le site GitHub Pages. Conserver `referrerpolicy="strict-origin-when-cross-origin"` sur les iframes. Si l’erreur persiste en HTTP, vérifier dans Network le Referer de la requête embed et les protections du navigateur.

## Animation du titre

`title-animation.js` déplace les mêmes lettres entre sept versions du titre. Playful Data reste affiché 6 secondes à la première occurrence, puis 15 secondes aux suivantes, chaque variante 3,5 secondes; Trois modes sont conservés : groupes de trois (0), lettres individuelles (1) et défilement rapide des caractères sur place (2, toutes les 50 ms). Seul le mode 2 est actif; modifier `activeModes` dans `title-animation.js` pour changer la sélection. Pour les déplacements, avec des départs décalés et de petites trajectoires courbes (700 à 850 ms, plus les délais). Modifier `phrases` et les durées dans ce fichier. Un onglet masqué suspend le minuteur; le survol ne le suspend pas. Le premier minuteur démarre à l’initialisation du script, sans attendre les polices ni les vidéos. Avec la préférence de réduction des animations, le titre reste fixe. Sans JavaScript, le titre HTML reste visible. Vérifier manuellement les mouvements, le cadrage mobile et la lecture des vidéos.

Le titre animé utilise Archivo Black, hébergée dans `assets/fonts/archivo-black.woff2` avec sa licence `archivo-black-OFL.txt`. Le reste du site conserve Lato. La taille et le rose du titre se règlent dans `.featured h1` et `--project-accent`. La mesure centrée des lettres se règle dans `.title-ruler`.

Le mode de défilement alterne gauche → droite, droite → gauche, centre → bords et bords → centre. Chaque caractère défile pendant 400 ms, avec un décalage de 45 ms selon sa position dans la vague.

Le nom LANDSLIDE superposé à la photo utilise Raleway, hébergée dans `assets/fonts/raleway-variable.woff2` avec la licence `raleway-OFL.txt`. Playful Data conserve Archivo Black.
