import type { Movie } from './types';

export const STARS_COUNT: number = 10;
export const API_KEY_OMDB: string = 'a4c6291a';
export const TIME_OUT_SEC: number = 10;
export const API_URL_OMDB = 'https://www.omdbapi.com';
export const DEFAULT_BOX_POSTER_CLASS: string =
  'w-16 h-24 shrink-0 rounded-sm bg-background-200 flex items-center justify-center text-center overflow-hidden';
export const DEBOUNCE_MS: number = 350;
export const NOT_FOUND_MESSAGE: string = 'Movie not found!';
export const EMPTY_MOVIES: Movie[] = [];
