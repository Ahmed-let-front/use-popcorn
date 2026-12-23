import { useEffect, useRef, useState } from 'react';
import { API_KEY_OMDB, API_URL_OMDB, DEBOUNCE_MS } from '../config';
import { Ajax } from '../helpers';
import {
  movieSearchResponseSchema,
  omdbErrorSchema,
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
          movieSearchResponseSchema,
          controller.signal,
          omdbErrorSchema,
        );

        setMovies(data.Search ?? initRef.current);
      } catch (err) {
        if (controller.signal.aborted) return;
        if (err instanceof Error && err.name === 'AbortError') return;
        setError(err instanceof Error ? err.message : String(err));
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
