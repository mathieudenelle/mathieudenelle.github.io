# Portfolio BUT GEII — Mathieu Denelle

Site statique (HTML + CSS, sans outil de build), prévu pour GitHub Pages. Thème sombre bleu nuit, accent cuivre, polices IBM Plex Sans et IBM Plex Mono (chargées depuis Google Fonts).

```
index.html                       accueil : présentation, projets IUT, projets perso, expérience, compétences, contact
projets/*.html                   une page détaillée par projet (format « journal de projet »)
assets/css/style.css             tout le style (couleurs et polices en haut du fichier)
assets/js/site.js                menu mobile + année du pied de page
assets/img/                      tes photos de projets (à créer au fil de l'eau)
assets/cv/cv-mathieu-denelle.pdf ton CV : à déposer ici, sous ce nom exact
.nojekyll                        dit à GitHub Pages de servir les fichiers tels quels
.gitignore                       empêche de publier les .zip
```

## 1. Compléter le contenu

Tout ce qui est **en italique gris souligné de pointillés** sur le site (classe `todo` dans le HTML) est à remplacer.
Pour retrouver les emplacements :

```powershell
Select-String -Path index.html, projets\*.html -Pattern 'class="todo"' | Group-Object Path | Select-Object Name, Count
```

Quand un texte est rempli, enlève aussi la balise : `<span class="todo">Ville</span>` → `Nantes`.

### Ajouter une photo

Remplace le cadre quadrillé :

```html
<div class="media ph" role="img" aria-label="Photo du robot" data-label="Photo du robot"></div>
```

par :

```html
<div class="media"><img src="../assets/img/robot-cachan.jpg" alt="Le robot sur la piste du concours"></div>
```

(depuis `index.html`, le chemin commence par `assets/…` et non `../assets/…`). Images en JPG ou WebP,
1600 px de large maximum, pour que le site reste rapide et net.

Une vidéo : `<div class="media"><video src="../assets/img/releve.mp4" controls muted loop playsinline></video></div>`
(ou une vidéo YouTube intégrée si le fichier dépasse quelques Mo).

### Ajouter un projet

Copie une page de `projets/`, renomme-la, modifie-la, puis ajoute une carte dans `index.html`
(copie un bloc `<a class="card" …>`). Pense aussi aux liens « Précédent / Suivant » en bas des pages voisines.

## 2. Mettre en ligne sur GitHub Pages (gratuit)

1. Crée un dépôt **public** sur github.com, par exemple `portfolio`.
2. Dans ce dossier :

```powershell
git init
git add .
git commit -m "Portfolio BUT GEII"
git branch -M main
git remote add origin https://github.com/TON-PSEUDO/portfolio.git
git push -u origin main
```

3. Sur GitHub : **Settings → Pages → Build and deployment → Source : Deploy from a branch**,
   branche `main`, dossier `/ (root)`, **Save**.
4. Après une à deux minutes, le site est en ligne à `https://TON-PSEUDO.github.io/portfolio/`.

Astuce : si le dépôt s'appelle `TON-PSEUDO.github.io`, l'adresse devient simplement `https://TON-PSEUDO.github.io/`.

Pour publier une modification : `git add .`, `git commit -m "…"`, `git push`.

## 3. Prévisualiser en local

```powershell
python -m http.server 8000
```

puis ouvre http://localhost:8000.

## Faire vivre le portfolio

- **Photos :** au moins 2 ou 3 vues par projet (vue d'ensemble, détail, en fonctionnement), nettes, chacune avec sa légende (`<figcaption>`). Un clic sur une photo l'ouvre en plein écran.
- **Version PDF :** le bouton « Version PDF » de chaque page ouvre l'impression du navigateur ; choisis « Enregistrer au format PDF ». La mise en page imprimée est blanche, sans menu, et masque les emplacements photo vides.
- **Mise à jour :** à chaque modification, change la date « Mis à jour le … » en bas de page (dans chaque fichier HTML).
- **Tri :** un projet inachevé ou sans visuel dessert plus qu'il ne sert. Garde seulement ce dont tu es fier.

## Avant la soutenance

- [ ] plus aucun texte en italique gris pointillé sur le site
- [ ] `assets/cv/cv-mathieu-denelle.pdf` présent et téléchargeable
- [ ] au moins une photo nette par projet
- [ ] orthographe relue (elle est évaluée)
- [ ] site testé sur téléphone
