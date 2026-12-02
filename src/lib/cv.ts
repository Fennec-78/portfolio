import fs from 'node:fs';
import path from 'node:path';
import { profile } from '../data/profile';

/** Vrai si le CV est présent dans public/ : sinon les liens sont remplacés par un TODO.
 * Vérifié à chaque rendu, pour que le serveur de dev voie un CV ajouté après son lancement. */
export const hasCv = () => fs.existsSync(path.resolve('public', profile.cv));

export const cvTodo = `TODO : déposer le CV dans public/${profile.cv}`;
