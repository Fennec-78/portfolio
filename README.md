# Portfolio d'Ilyes Zaïdi

Site statique (Astro) publié sur **https://fennec-78.github.io/portfolio**.

- `/` : présentation et projets phares
- `/projets` : tous les projets, filtrables par discipline et par type
- `/projets/<slug>` : l'étude de cas d'un projet
- `/a-propos` : parcours, compétences, autres expériences, contact

## Lancer le site en local

Prérequis : Node.js 22 ou plus récent.

```bash
npm install        # une seule fois
npm run dev        # http://localhost:4321/portfolio/ , rechargement automatique
npm run build      # construit le site dans dist/ (échoue si un projet est mal rempli)
npm run preview    # sert dist/ pour vérifier le résultat final
npm run todos      # liste tout ce qui reste à remplir
npm run media      # convertit les captures de medias-sources/ (voir « Médias »)
```

## Ajouter un projet

Pas besoin de toucher au code. Il suffit de :

1. créer `src/content/projects/<slug>.md` (copier `snake.md` est le plus simple) ;
2. mettre ses **images** dans `src/content/projects/<slug>/` (elles sont redimensionnées et converties en WebP au build) ;
3. mettre ses **vidéos** dans `public/media/<slug>/` (elles sont servies telles quelles) ;
4. lancer `npm run build`. Si un champ manque ou est invalide, le message d'erreur indique lequel.

Le projet apparaît alors sur `/projets`, dans les filtres, dans la navigation précédent/suivant et dans le sitemap. Avec `featured: true`, il apparaît aussi sur l'accueil (4 projets au maximum, triés par `order`).

### Champs du frontmatter

| Champ | Obligatoire | Exemple / rôle |
| --- | --- | --- |
| `title` | oui | `Snake` |
| `slug` | oui | `snake`, donne l'adresse `/projets/snake` |
| `pitch` | oui | Une phrase qui décrit le jeu |
| `type` | oui | `Équipe`, `Personnel` ou `Cours`, ou plusieurs : `[Équipe, Cours]` |
| `status` | non | `Terminé` (par défaut) ou `En cours` |
| `featured` | non | `true` pour l'afficher sur l'accueil |
| `order` | oui | Ordre d'affichage, du plus petit au plus grand |
| `role` | oui | Ton rôle, affiché sur la vignette |
| `team` | oui | `6 personnes` |
| `duration` | oui | `1 semaine, du 25 au 31 janvier 2026` |
| `engine` | oui | `Unity` (même format pour tous les projets, sans version) |
| `languages`, `tools`, `platforms` | non | Listes : `[C#]` |
| `disciplines` | oui | Une ou plusieurs valeurs parmi celles de `src/data/taxonomy.ts` |
| `thumbnail` | non | Vignette : `webm`, `mp4`, `poster` (image), `alt` |
| `hero` | non | Vidéo principale de la page projet (voir « Médias ») |
| `contributions` | oui | Liste de ce que **tu** as fait |
| `systems` | non | Blocs « Systèmes et techniques » (voir plus bas) |
| `learnings` | non | 2 ou 3 points « Ce que j'en retiens » |
| `gallery` | non | Liste de médias avec légende |
| `links` | non | `itch`, `video`, `repo` (adresses complètes) |

Le texte sous le frontmatter est le paragraphe « Le projet ».

Dans les textes du frontmatter, `**gras**` et `` `NomDuScript` `` sont reconnus. Tout texte qui contient `TODO` s'affiche sur le site dans un encadré surligné : rien d'inachevé ne passe inaperçu.

Pour ajouter une discipline (par ex. `Audio`), ajoute-la dans `src/data/taxonomy.ts`.

### Médias

Trois formes possibles, pour `hero`, `gallery[]` et `systems[].media` :

```yaml
# Vidéo hébergée sur le site (lecteur HTML5)
- kind: video
  webm: /media/snake/partie.webm
  mp4: /media/snake/partie.mp4
  poster: ./snake/partie.png
  alt: Le serpent mange une pomme et accélère.
  caption: Le bonus de vitesse en action.

# Vidéo YouTube (le lecteur ne se charge qu'au clic)
- kind: youtube
  id: dQw4w9WgXcQ
  alt: Trailer de Lil' Sbires.
  caption: Trailer de la version de démo.

# Image
- kind: image
  src: ./snake/menu.png
  alt: Menu principal avec le top 10 des scores.
  caption: Menu principal.
```

Le `alt` décrit ce qu'on **voit** (« Le serpent bleu se dirige vers une pomme… »), jamais un mot générique comme « Gameplay ».

### Ajouter les médias d'un projet (méthode rapide)

Chaque fiche contient déjà, en commentaire, les médias prévus à leur place (vignette, vidéo principale, une vidéo par système, galerie). Chaque bloc est précédé d'une ligne `# [média]` qui dit quel fichier capturer et ce qu'il doit montrer.

1. Dépose tes captures brutes dans `medias-sources/<slug>/` (dossier ignoré par git), avec le nom indiqué : `vignette.mp4`, `hero.mp4`, `reconnexion.mp4`, `village.png`…
2. Pour ne garder qu'un passage d'une vidéo, ajoute le début (et la fin) en secondes au nom : `vignette@42.mp4` (8 s à partir de 42 s), `hero@10-75.mp4`.
3. Lance `npm run media`. Les vidéos sont converties en WebM + MP4 dans `public/media/<slug>/`, avec leur image fixe en `.jpg` dans `src/content/projects/<slug>/`. Les images y sont copiées. Les fichiers déjà à jour sont sautés (`npm run media -- --force` pour tout refaire, `npm run media -- chat` pour un seul projet).
4. Dans le `.md`, retire les `# ` devant le bloc du média ajouté (pas devant la ligne `# [média]`). Pour la galerie, décommente aussi la ligne `# gallery:`. Si une image est en `.jpg`, corrige l'extension dans `src`.
5. Vérifie l'`alt` : il doit décrire ce qu'on voit vraiment dans ta capture.

`npm run media` utilise ffmpeg : `winget install Gyan.FFmpeg`, puis rouvrir le terminal. `npm run todos` signale une vidéo citée dans un `.md` mais absente de `public/media/`.

### Préparer une vignette vidéo à la main

Une vignette fait 6 à 10 secondes, en 16:9, sans son, et pèse idéalement moins de 1,5 Mo. Avec [ffmpeg](https://ffmpeg.org/) :

```bash
# WebM (léger, utilisé en priorité)
ffmpeg -i capture.mp4 -ss 0 -t 8 -vf "scale=960:-2,fps=30" -an -c:v libvpx-vp9 -b:v 0 -crf 40 -row-mt 1 public/media/snake/vignette.webm
# MP4 (secours pour Safari ancien)
ffmpeg -i capture.mp4 -ss 0 -t 8 -vf "scale=960:-2,fps=30" -an -c:v libx264 -crf 26 -preset slow -pix_fmt yuv420p -movflags +faststart public/media/snake/vignette.mp4
# Image fixe (affichée avant la lecture et si l'utilisateur réduit les animations)
ffmpeg -i public/media/snake/vignette.mp4 -frames:v 1 src/content/projects/snake/vignette.png
```

Puis dans le `.md` :

```yaml
thumbnail:
  webm: /media/snake/vignette.webm
  mp4: /media/snake/vignette.mp4
  poster: ./snake/vignette.png
  alt: Le serpent bleu attrape un piment et accélère sur la grille.
```

Les vignettes ne se chargent que lorsqu'elles sont utiles : à l'écran sur l'accueil, au survol sur `/projets` (à l'écran sur mobile). Rien ne se lance si le visiteur a demandé moins d'animations, et un bouton permet de mettre les aperçus en pause.

### Diagrammes

Un bloc système peut avoir un diagramme SVG (machine à états, flux…) :

```yaml
diagram:
  file: ./snake/flux-scenes.svg
  alt: Description complète du schéma pour les lecteurs d'écran.
```

Le SVG est inséré dans la page : utilise `currentColor` pour les traits, ils prendront la couleur d'encre du site. Voir `src/content/projects/snake/flux-scenes.svg`.

## Déployer

Le déploiement est automatique : chaque `git push` sur `main` lance `.github/workflows/deploy.yml`, qui construit le site et le publie sur GitHub Pages en 1 à 2 minutes.

Une seule fois, sur GitHub : **Settings > Pages > Build and deployment > Source : GitHub Actions**.

Le site est servi sous `/portfolio` : la configuration est dans `astro.config.mjs` (`site` et `base`). Dans le code, les liens internes passent par `url()` (`src/lib/text.ts`) pour inclure ce préfixe.

## Modifier les textes

- Textes d'interface (menus, boutons, titres de sections) : `src/i18n/fr.ts`
- Identité, parcours, compétences, contact : `src/data/profile.ts`
- CV : remplacer `public/cv/CV_Zaidi_Ilyes.pdf` (garder le même nom)
- Image d'aperçu LinkedIn : `public/og.png` (1200 × 630)

### Ajouter l'anglais plus tard

Les textes ne sont pas écrits dans les composants. Pour une version anglaise : copier `src/i18n/fr.ts` en `en.ts`, créer `src/data/profile.en.ts`, ajouter un champ de langue (ou un dossier `en/`) aux projets, puis générer les pages sous `/en/` avec la configuration `i18n` d'Astro.

## Structure

```
src/
  content.config.ts      schéma des projets (Zod)
  content/projects/      un .md par projet + ses images
  data/                  profil, listes de disciplines et de types
  i18n/fr.ts             textes d'interface
  components/            vignette vidéo, fiche technique, bloc système…
  layouts/Base.astro     <head>, SEO, en-tête, pied de page
  pages/                 accueil, projets, étude de cas, à propos, 404
  scripts/               previews vidéo et filtres (seul JavaScript du site)
  styles/                palette, typographie, grille
public/
  cv/  media/  og.png  favicon.svg  robots.txt
```
