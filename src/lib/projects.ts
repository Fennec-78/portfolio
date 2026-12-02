import { getCollection } from 'astro:content';

/** Tous les projets, triés par le champ `order`. */
export async function getProjects() {
  const all = await getCollection('projects');
  return all.sort((a, b) => a.data.order - b.data.order);
}
