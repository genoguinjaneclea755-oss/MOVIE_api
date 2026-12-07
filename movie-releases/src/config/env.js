import { TMDB_SECRET } from './secrets';

const clean = (value) =>
  String(value || '')
    .trim()
    .replace(/^['"]|['"]$/g, '');

export const TMDB_KEY = clean(TMDB_SECRET);
export const BASE_URL = 'https://api.themoviedb.org/3';
export const IMG_BASE = 'https://image.tmdb.org/t/p';