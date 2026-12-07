import client from './client';

export const getNowPlaying = (page = 1) =>
  client.get('/movie/now_playing', { params: { page } }).then((r) => r.data);

export const getUpcoming = (page = 1) =>
  client.get('/movie/upcoming', { params: { page } }).then((r) => r.data);

export const getMovieDetails = (id) =>
  client
    .get(`/movie/${id}`, { params: { append_to_response: 'credits' } })
    .then((r) => r.data);