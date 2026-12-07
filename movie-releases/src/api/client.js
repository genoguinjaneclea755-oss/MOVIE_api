import axios from 'axios';
import { BASE_URL, TMDB_KEY } from '../config/env';

const isPlaceholder = TMDB_KEY.includes('PASTE_YOUR') || TMDB_KEY.includes('your_tmdb');
const isToken = TMDB_KEY.startsWith('eyJ');

console.log(
  '[TMDB] key status:',
  !TMDB_KEY || isPlaceholder
    ? 'MISSING (edit src/config/secrets.js)'
    : `${TMDB_KEY.length} chars, ${isToken ? 'bearer token' : 'api key'}`
);

const client = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: isToken
    ? { Authorization: `Bearer ${TMDB_KEY}`, accept: 'application/json' }
    : { accept: 'application/json' },
  params: isToken
    ? { language: 'en-US' }
    : { api_key: TMDB_KEY, language: 'en-US' },
});

client.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const detail = error.response?.data?.status_message;

    if (!TMDB_KEY || isPlaceholder) {
      error.message = 'TMDB key is not set. Open src/config/secrets.js and paste your key.';
    } else if (status === 401) {
      error.message = `TMDB rejected the key (401): ${detail || 'invalid key'}`;
    } else if (!error.response) {
      error.message = 'Network error: check your internet connection.';
    }

    return Promise.reject(error);
  }
);

export default client;