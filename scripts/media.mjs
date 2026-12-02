// Prépare les médias des projets : npm run media
//
// Dépose tes captures brutes dans medias-sources/<slug>/ (dossier ignoré par git),
// puis lance la commande. Pour chaque fichier :
//   - vidéo nommée « vignette » : 8 s muettes, 960 px de large
//       -> public/media/<slug>/vignette.webm + .mp4, et l'image fixe src/content/projects/<slug>/vignette.jpg
//   - autre vidéo (ex. hero.mp4, reconnexion.mov) : 1280 px de large, son conservé
//       -> public/media/<slug>/<nom>.webm + .mp4, et l'image fixe src/content/projects/<slug>/<nom>.jpg
//   - image (png, jpg, webp) : copiée dans src/content/projects/<slug>/<nom>.<ext>
//       (Astro la redimensionne et la convertit en WebP au build)
//
// Pour ne garder qu'un passage d'une vidéo, ajoute le début (et la fin) en secondes au nom :
//   vignette@42.mp4      -> 8 s à partir de 42 s
//   hero@10-75.mp4       -> de 10 s à 75 s
//
// Les fichiers déjà convertis et plus récents que leur source sont sautés (--force pour tout refaire).
// À la fin, le script affiche le bloc YAML à coller dans le .md du projet.
//
// ffmpeg doit être installé (winget install Gyan.FFmpeg), ou son chemin donné dans FFMPEG_PATH.

import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const ROOT = process.cwd();
const SOURCES = path.join(ROOT, 'medias-sources');
const PROJECTS = path.join(ROOT, 'src/content/projects');
const PUBLIC_MEDIA = path.join(ROOT, 'public/media');
const FORCE = process.argv.includes('--force');
const ONLY = process.argv.slice(2).filter((a) => !a.startsWith('--'));

const VIDEO_EXT = new Set(['.mp4', '.mov', '.mkv', '.webm', '.avi']);
const IMAGE_EXT = new Set(['.png', '.jpg', '.jpeg', '.webp']);
const VIGNETTE_SECONDS = 8;

const ffmpeg = process.env.FFMPEG_PATH || 'ffmpeg';

// Noms de fichiers sûrs pour une URL : minuscules, sans accents ni espaces.
const clean = (s) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

// « hero@10-75 » -> { name: 'hero', start: 10, end: 75 }
function parseName(base) {
  const [raw, range] = base.split('@');
  const out = { name: clean(raw) };
  if (range) {
    const [start, end] = range.split('-').map(Number);
    if (Number.isFinite(start)) out.start = start;
    if (Number.isFinite(end)) out.end = end;
  }
  return out;
}

const upToDate = (src, ...outs) =>
  !FORCE && outs.every((o) => fs.existsSync(o) && fs.statSync(o).mtimeMs >= fs.statSync(src).mtimeMs);

function run(args) {
  const r = spawnSync(ffmpeg, ['-hide_banner', '-loglevel', 'error', '-y', ...args], { stdio: 'inherit' });
  if (r.error) {
    console.error(
      `\nffmpeg introuvable (${ffmpeg}). Installe-le avec « winget install Gyan.FFmpeg » puis rouvre le terminal,` +
        ` ou donne son chemin dans la variable FFMPEG_PATH.`,
    );
    process.exit(1);
  }
  if (r.status !== 0) throw new Error(`ffmpeg a échoué : ${args.join(' ')}`);
}

function convertVideo(slug, file, info) {
  const isVignette = info.name === 'vignette';
  const outDir = path.join(PUBLIC_MEDIA, slug);
  const imgDir = path.join(PROJECTS, slug);
  fs.mkdirSync(outDir, { recursive: true });
  fs.mkdirSync(imgDir, { recursive: true });

  const webm = path.join(outDir, `${info.name}.webm`);
  const mp4 = path.join(outDir, `${info.name}.mp4`);
  const poster = path.join(imgDir, `${info.name}.jpg`);
  if (upToDate(file, webm, mp4, poster)) return { skipped: true };

  const cut = [];
  if (info.start !== undefined) cut.push('-ss', String(info.start));
  if (isVignette) cut.push('-t', String(VIGNETTE_SECONDS));
  else if (info.end !== undefined) cut.push('-t', String(info.end - (info.start ?? 0)));

  const width = isVignette ? 960 : 1280;
  const scale = ['-vf', `scale='min(${width},iw)':-2,fps=30`];

  if (isVignette) {
    run([...cut, '-i', file, ...scale, '-an', '-c:v', 'libvpx-vp9', '-b:v', '0', '-crf', '40', '-row-mt', '1', webm]);
    run([...cut, '-i', file, ...scale, '-an', '-c:v', 'libx264', '-crf', '26', '-preset', 'slow',
      '-pix_fmt', 'yuv420p', '-movflags', '+faststart', mp4]);
  } else {
    run([...cut, '-i', file, ...scale, '-c:v', 'libvpx-vp9', '-b:v', '0', '-crf', '34', '-row-mt', '1',
      '-c:a', 'libopus', '-b:a', '96k', webm]);
    run([...cut, '-i', file, ...scale, '-c:v', 'libx264', '-crf', '23', '-preset', 'slow',
      '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-c:a', 'aac', '-b:a', '128k', mp4]);
  }
  run(['-i', mp4, '-frames:v', '1', '-q:v', '3', poster]);

  const size = (f) => `${(fs.statSync(f).size / 1e6).toFixed(1)} Mo`;
  console.log(`  ${info.name}.webm (${size(webm)}), ${info.name}.mp4 (${size(mp4)}), ${info.name}.jpg`);
  if (isVignette && fs.statSync(webm).size > 1.5e6) {
    console.log('  ! vignette au-dessus de 1,5 Mo : choisis un passage plus calme ou plus court');
  }
  return { skipped: false };
}

function copyImage(slug, file, info, ext) {
  const imgDir = path.join(PROJECTS, slug);
  fs.mkdirSync(imgDir, { recursive: true });
  const out = path.join(imgDir, `${info.name}${ext === '.jpeg' ? '.jpg' : ext}`);
  if (upToDate(file, out)) return { skipped: true, out };
  fs.copyFileSync(file, out);
  console.log(`  ${path.basename(out)}`);
  return { skipped: false, out };
}

function yaml(slug, info, kind, imageFile) {
  if (kind === 'vignette') {
    return `thumbnail:
  webm: /media/${slug}/vignette.webm
  mp4: /media/${slug}/vignette.mp4
  poster: ./${slug}/vignette.jpg
  alt: <ce qu'on voit dans la vidéo>`;
  }
  if (kind === 'video') {
    return `- kind: video
  webm: /media/${slug}/${info.name}.webm
  mp4: /media/${slug}/${info.name}.mp4
  poster: ./${slug}/${info.name}.jpg
  alt: <ce qu'on voit dans la vidéo>
  caption: <légende>`;
  }
  return `- kind: image
  src: ./${slug}/${path.basename(imageFile)}
  alt: <ce qu'on voit sur l'image>
  caption: <légende>`;
}

// Un dossier source par projet, créé au besoin.
const slugs = fs
  .readdirSync(PROJECTS)
  .filter((f) => f.endsWith('.md'))
  .map((f) => f.slice(0, -3))
  .filter((s) => !ONLY.length || ONLY.includes(s));

for (const slug of slugs) fs.mkdirSync(path.join(SOURCES, slug), { recursive: true });

const snippets = [];
let found = 0;

for (const slug of slugs) {
  const dir = path.join(SOURCES, slug);
  const files = fs.readdirSync(dir).filter((f) => !f.startsWith('.'));
  if (!files.length) continue;
  console.log(`\n${slug}`);

  for (const f of files) {
    const ext = path.extname(f).toLowerCase();
    const info = parseName(path.basename(f, path.extname(f)));
    const full = path.join(dir, f);
    if (VIDEO_EXT.has(ext)) {
      found++;
      const r = convertVideo(slug, full, info);
      if (r.skipped) console.log(`  ${f} : déjà à jour`);
      else snippets.push([slug, yaml(slug, info, info.name === 'vignette' ? 'vignette' : 'video')]);
    } else if (IMAGE_EXT.has(ext)) {
      found++;
      const r = copyImage(slug, full, info, ext);
      if (r.skipped) console.log(`  ${f} : déjà à jour`);
      else snippets.push([slug, yaml(slug, info, 'image', r.out)]);
    } else {
      console.log(`  ${f} : ignoré (format non pris en charge)`);
    }
  }
}

if (!found) {
  console.log(`Aucune capture trouvée. Dépose tes fichiers dans medias-sources/<projet>/ puis relance « npm run media ».`);
  console.log(`Projets : ${slugs.join(', ')}`);
} else if (snippets.length) {
  console.log(
    '\nÀ coller dans le .md du projet. thumbnail va en haut ; une vidéo ou une image va dans gallery (liste),\n' +
      'ou seule dans hero: ou systems[].media: (sans le tiret, décalée de 2 espaces).',
  );
  for (const [slug, s] of snippets) console.log(`\n# ${slug}\n${s}`);
}
