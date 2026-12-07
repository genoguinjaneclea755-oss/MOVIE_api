import axios from 'axios';
import { BASE_URL, TMDB_KEY } from '../config/env';

// A TMDB "API Read Access Token" is a long JWT that starts with "eyJ".
// A normal "API Key" is a short 32-character string.
const isToken = TMDB_KEY.startsWith('eyJ');

if (!TMDB_KEY) {
  console.warn(
    '[TMDB] Key is missing. Add EXPO_PUBLIC_TMDB_KEY to .env, then run: npx expo start -c'
  );
}

const client = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: isToken
    ? {
        Authorization: `Bearer ${TMDB_KEY}`,
        'Content-Type': 'application/json;charset=utf-8',
      }
    : undefined,
  params: isToken
    ? { language: 'en-US' }
    : { api_key: TMDB_KEY, language: 'en-US' },
});

client.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      error.message =
        'Invalid TMDB key (401). Check EXPO_PUBLIC_TMDB_KEY in .env and restart with: npx expo start -c';
    }
    return Promise.reject(error);
  }
);

export default client;