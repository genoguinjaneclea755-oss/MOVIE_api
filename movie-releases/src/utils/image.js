import { IMG_BASE } from '../config/env';

export const posterUrl = (path, size = 'w500') =>
  path ? `${IMG_BASE}/${size}${path}` : null;

export const backdropUrl = (path, size = 'w780') =>
  path ? `${IMG_BASE}/${size}${path}` : null;