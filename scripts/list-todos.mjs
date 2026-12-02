// Liste tous les TODO restants dans les contenus du site : npm run todos
import fs from 'node:fs';
import path from 'node:path';

const roots = ['src/content/projects', 'src/data'];
const exts = new Set(['.md', '.ts']);
let total = 0;

const walk = (dir) => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
      continue;
    }
    if (!exts.has(path.extname(entry.name))) continue;

    const content = fs.readFileSync(full, 'utf-8');
    const hits = content
      .split('\n')
      .map((line, i) => ({ line: line.trim(), n: i + 1 }))
      .filter(({ line }) => line.includes('TODO') && !line.startsWith('//'))
      .map(({ line, n }) => `l.${n}  ${line.length > 140 ? line.slice(0, 137) + '...' : line}`);

    // Un projet sans aucune vidéo affiche des emplacements TODO à la place.
    if (entry.name.endsWith('.md') && !/^\s+(webm|mp4|id):/m.test(content)) {
      hits.push('aucune vidéo : vignette, vidéo principale et vidéos des systèmes à ajouter');
    }

    // Une vidéo référencée mais absente de public/ ne casse pas le build : on la signale ici.
    if (entry.name.endsWith('.md')) {
      for (const m of content.matchAll(/^\s*(?:webm|mp4):\s*(\/media\/\S+)/gm)) {
        if (!fs.existsSync(path.join('public', m[1]))) hits.push(`vidéo absente : public${m[1]} (npm run media)`);
      }
    }

    if (hits.length) {
      console.log(`\n${full.split(path.sep).join('/')}`);
      hits.forEach((h) => console.log(`  ${h}`));
      total += hits.length;
    }
  }
};

roots.forEach(walk);

if (!fs.existsSync('public/cv/CV_Zaidi_Ilyes.pdf')) {
  console.log('\npublic/cv/\n  CV absent : déposer CV_Zaidi_Ilyes.pdf (les liens « CV (PDF) » réapparaissent seuls)');
  total++;
}
console.log(`\n${total} TODO restant(s).`);
