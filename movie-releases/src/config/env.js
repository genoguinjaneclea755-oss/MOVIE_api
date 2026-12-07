const clean = (value) =>
  (value || '')
    .trim()
    .replace(/^['"]|['"]$/g, '');

export const TMDB_KEY = clean(process.env.EXPO_PUBLIC_TMDB_KEY);
export const BASE_URL = 'https://api.themoviedb.org/3';
export const IMG_BASE = 'https://image.tmdb.org/t/p';