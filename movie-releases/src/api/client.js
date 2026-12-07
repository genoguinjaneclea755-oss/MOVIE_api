import axios from 'axios';
import { BASE_URL, TMDB_KEY } from '../config/env';

const client = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  params: { api_key: TMDB_KEY, language: 'en-US' },
});

export default client;