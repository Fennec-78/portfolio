// Petites aides de mise en forme pour les textes du frontmatter.
// Syntaxe acceptée : **gras**, `code`, et TODO (rendu en encadré visible).

const escape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Convertit une ligne de texte du frontmatter en HTML sûr. */
export function inline(text: string): string {
  let todo = '';
  let i = text.indexOf('TODO');
  if (i > 0 && text[i - 1] === '(') i--;
  if (i >= 0) {
    todo = text.slice(i);
    text = text.slice(0, i);
  }
  const html = escape(text)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/`(.+?)`/g, '<code>$1</code>');
  return todo ? `${html}<mark class="todo">${escape(todo)}</mark>` : html;
}

export const hasTodo = (text?: string) => !!text && text.includes('TODO');

/** Préfixe un chemin du dossier public/ avec la base du site (/portfolio). */
export function url(path: string): string {
  if (/^(https?:)?\/\//.test(path) || path.startsWith('mailto:')) return path;
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
}

/** Encadre les TODO dans du HTML déjà rendu (corps Markdown d'un projet). */
export function markTodos(html: string): string {
  return html.replace(/\(?TODO[^<]*/g, (m) => `<mark class="todo">${m}</mark>`);
}
