import { useEffect, useRef, useState } from 'react';
import {
  API_KEY_OMDB,
  API_URL_OMDB,
  DEBOUNCE_MS,
  NOT_FOUND_MESSAGE,
} from '../config';
import { Ajax } from '../helpers';
import {
  MovieSearchResponseSchema,
  OmdbErrorSchema,
  type Movie,
} from '../types';

const useMovies = (query: string, initState: Movie[]) => {
  const initRef = useRef(initState);
  const [movies, setMovies] = useState<Movie[]>(initRef.current);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    initRef.current = initState;
  }, [initState]);

  useEffect(() => {
    const trimmedQuery = query.trim();

    if (trimmedQuery.length < 3) {
      setIsLoading(false);
      setError('');
      setMovies(initRef.current);
      return;
    }

    const controller = new AbortController();

    const fetchMovies = async () => {
      try {
        setIsLoading(true);
        setError('');

        const data = await Ajax(
          `${API_URL_OMDB}/?apikey=${API_KEY_OMDB}&s=${encodeURIComponent(trimmedQuery)}`,
          MovieSearchResponseSchema,
          controller.signal,
          OmdbErrorSchema,
        );

        setMovies(data.Search);
      } catch (err) {
        if (controller.signal.aborted) return;
        if (err instanceof Error && err.name === 'AbortError') return;

        const message = err instanceof Error ? err.message : String(err);

        if (message === NOT_FOUND_MESSAGE) {
          setMovies([]);
          setError('');
          return;
        }

        setError(message);
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };
    const timerId = setTimeout(() => {
      void fetchMovies();
    }, DEBOUNCE_MS);

    return () => {
      controller.abort();
      clearTimeout(timerId);
    };
  }, [query]);

  return { isLoading, error, movies };
};

export default useMovies;
